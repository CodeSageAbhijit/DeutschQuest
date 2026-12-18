import 'dart:async';
import 'dart:convert';
import 'dart:io';

import 'package:cryptography/cryptography.dart';

class SyncFailure implements Exception {
  final String message;
  const SyncFailure(this.message);
  @override
  String toString() => message;
}

class Conflict extends SyncFailure {
  final Map remote;
  final String stamp;
  Conflict(this.remote, this.stamp)
    : super('Another device made changes. Choose a copy.');
}

class Cloud {
  final Uri file;
  final String login, password, secret;
  final HttpClient Function() client;
  Cloud(
    this.file,
    this.login,
    this.password,
    this.secret, {
    HttpClient Function()? transport,
  }) : client = transport ?? (() => HttpClient()) {
    if (file.scheme != 'https' ||
        file.host.isEmpty ||
        file.userInfo.isNotEmpty ||
        file.hasQuery ||
        file.hasFragment ||
        login.contains(':') ||
        login.isEmpty ||
        password.isEmpty)
      throw const SyncFailure(
        'Enter an HTTPS folder, account name and app password.',
      );
    try {
      if (base64Url.decode(secret).length != 32) throw const FormatException();
    } catch (_) {
      throw const SyncFailure(
        'Enter the original 44-character sync key or generate one for a new vault.',
      );
    }
  }
  static Future<String> newKey() async => base64Url.encode(
    await (await AesGcm.with256bits().newSecretKey()).extractBytes(),
  );
  static Cloud load(Map m, {HttpClient Function()? transport}) {
    var raw = (m['folder'] as String).trim();
    if (!raw.endsWith('/')) raw += '/';
    return Cloud(
      Uri.parse(raw).resolve('DeutschQuest-v1.bin'),
      m['login'],
      m['password'],
      m['secret'],
      transport: transport,
    );
  }

  SecretKey get key => SecretKey(base64Url.decode(secret));
  Future<String> seal(Map data) async {
    final box = await AesGcm.with256bits().encrypt(
      utf8.encode(jsonEncode(data)),
      secretKey: key,
    );
    return base64.encode(box.concatenation());
  }

  Future<Map> open(String value) async {
    try {
      final box = SecretBox.fromConcatenation(
        base64.decode(value),
        nonceLength: 12,
        macLength: 16,
      );
      final m = jsonDecode(
        utf8.decode(await AesGcm.with256bits().decrypt(box, secretKey: key)),
      );
      if (m is! Map || m['schema'] != 1 || m['profile'] is! Map)
        throw const FormatException();
      return m['profile'];
    } catch (_) {
      throw const SyncFailure(
        'Wrong key or damaged cloud file. Neither copy was changed.',
      );
    }
  }

  Future<(int, String?, String)> request(
    String method, {
    String? body,
    String? stamp,
  }) async {
    final c = client();
    try {
      return await (() async {
        final req = await c.openUrl(method, file);
        req.followRedirects = false;
        req.headers.set(
          'Authorization',
          'Basic ${base64.encode(utf8.encode('$login:$password'))}',
        );
        req.headers.set('Cache-Control', 'no-cache');
        if (body != null) {
          req.headers.set(
            stamp == null ? 'If-None-Match' : 'If-Match',
            stamp ?? '*',
          );
          req.headers.contentType = ContentType.binary;
          req.contentLength = body.length;
          req.add(ascii.encode(body));
        }
        final res = await req.close();
        final bytes = <int>[];
        await for (final chunk in res) {
          if (bytes.length + chunk.length > 8000000)
            throw const SyncFailure('Cloud file too large.');
          bytes.addAll(chunk);
        }
        final status = res.statusCode;
        if (status == 401 || status == 403)
          throw const SyncFailure(
            'Access denied. Check your account and app password.',
          );
        if (status == 412)
          throw const SyncFailure(
            'Another device just saved. Sync again to compare.',
          );
        if (status >= 300 && !(status == 404 && method == 'GET'))
          throw SyncFailure(
            'WebDAV returned $status. Check the direct folder URL.',
          );
        return (
          status,
          res.headers.value('etag'),
          utf8.decode(bytes, allowMalformed: true),
        );
      })().timeout(const Duration(seconds: 25));
    } on SyncFailure {
      rethrow;
    } catch (_) {
      throw const SyncFailure(
        'Connection unavailable. Your progress stays on this device.',
      );
    } finally {
      c.close(force: true);
    }
  }

  static Future<String> digest(Map data) async => base64Url.encode(
    (await Sha256().hash(utf8.encode(jsonEncode(data)))).bytes,
  );
  Future<Map> exchange(
    Map local,
    String? base, {
    bool fresh = false,
    String? resolution,
    String? expected,
  }) async {
    var (status, stamp, data) = await request('GET');
    if (status != 404) {
      if (stamp == null || stamp.startsWith('W/'))
        throw const SyncFailure(
          'This server must provide strong ETags to prevent lost changes.',
        );
      var remote = await open(data);
      var hash = await digest(remote), here = await digest(local);
      if (hash == here) return local;
      if (resolution != null && expected != stamp)
        throw Conflict(remote, stamp);
      if (resolution == 'remote' ||
          resolution == null && (here == base || fresh))
        return remote;
      if (resolution != 'local' && hash != base) throw Conflict(remote, stamp);
    } else if (base != null || resolution != null) {
      throw const SyncFailure(
        'Cloud copy missing. Reconnect to initialize a new vault.',
      );
    }
    await request(
      'PUT',
      body: await seal({'schema': 1, 'profile': local}),
      stamp: status == 404 ? null : stamp,
    );
    final (_, newStamp, stored) = await request('GET');
    var readback = await open(stored);
    if (await digest(readback) != await digest(local))
      throw Conflict(readback, newStamp ?? '');
    return local;
  }
}
