
import 'dart:io';
import 'dart:convert';
import '../lib/sync.dart';

void check(bool ok){if(!ok)throw StateError('WebDAV assertion failed');}
Future<void> main(List<String> args)async{
 final serverContext=SecurityContext()..useCertificateChain(args.first)..usePrivateKey(args.last);
 final trust=SecurityContext()..setTrustedCertificates(args.first);
 final server=await HttpServer.bindSecure(InternetAddress.loopbackIPv4,0,serverContext);
 int rev=0,puts=0;String? content;bool race=false,weak=false;
 server.listen((req)async{
 final r=req.response;
 if(req.headers.value('authorization')!='Basic ${base64.encode(utf8.encode("demo:test"))}'){r.statusCode=401;}
 else if(req.method=='GET'){
 if(content==null){r.statusCode=404;}else{r.headers.set('etag',weak?'W/"$rev"':'"$rev"');r.write(content);}
 }else if(req.method=='PUT'){
 var data=await utf8.decoder.bind(req).join();
 if(race||(rev==0?req.headers.value('if-none-match')!='*':req.headers.value('if-match')!='"$rev"')){r.statusCode=412;}
 else{content=data;puts++;rev++;r.statusCode=201;}
 }else{r.statusCode=400;}
 await r.close();
 });
 final key=await Cloud.newKey();
 Cloud device(String k,[String pass='test'])=>Cloud.load({'folder':'https://127.0.0.1:${server.port}/user','login':'demo','password':pass,'secret':k},transport:()=>HttpClient(context:trust)..badCertificateCallback=(cert,host,port)=>host=='127.0.0.1'&&port==server.port&&cert.pem.trim()==File(args.first).readAsStringSync().trim());
 var a=device(key),b=device(key),profile={'name':'Privat','xp':30};
 Future<void> rejects(Future<Map> request,String phrase)async{
 try{await request;throw StateError('Unexpected success');}on SyncFailure catch(e){check(e.message.contains(phrase));}
 }
 try{
 await a.exchange(profile,null);check(puts==1&&!content!.contains('Privat'));
 var saved=await Cloud.digest(profile);
 check((await b.exchange({},null,fresh:true))['xp']==30);
 await a.exchange({'xp':90},saved);
 check((await b.exchange(profile,saved))['xp']==90);
 await rejects(b.exchange({'xp':42},saved),'Another device');
 await rejects(b.exchange({'xp':42},saved,resolution:'local',expected:'"1"'),'Another device');
 await b.exchange({'xp':42},saved,resolution:'local',expected:'"2"');
 check(puts==3);
 await rejects(device(await Cloud.newKey()).exchange(profile,null),'Wrong key');
 await rejects(device(key,'bad').exchange(profile,null),'Access denied');
 weak=true;await rejects(a.exchange(profile,null),'strong ETags');weak=false;
 race=true;await rejects(a.exchange(profile,await Cloud.digest({'xp':42})),'just saved');
 check(puts==3);content='damaged';await rejects(a.exchange({},null,fresh:true),'damaged');
 content=null;await rejects(a.exchange(profile,saved),'missing');
 print('HTTPS two-device sync, readback, conflict, stale decision, 412, auth, wrong key, weak ETag, damage and deletion passed.');
 }finally{await server.close(force:true);}
}

