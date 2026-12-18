// Delayed successes count toward retention. Unseen skills get a neutral prior.
#[no_mangle]
pub extern "C" fn priority(correct:i32, total:i32, lapses:i32, overdue:i32)->i32 {
 let confidence=(100*(correct+1))/(total+2);
 100-confidence+15*lapses.clamp(0,4)+overdue.clamp(0,14)*3
}
#[no_mangle]
pub extern "C" fn gate(done:i32, last:i32, elapsed:i32, pending:i32)->i32 {
 if pending>0 || done-last>=3 || elapsed>=24 {1} else {0}
}
#[no_mangle]
pub extern "C" fn pass(hits:i32,total:i32,hard:i32,level:i32)->i32 {
 let threshold=if level>=2{85}else{80};
 (total>0 && hits*100>=total*threshold && hard>0) as i32
}
#[test] fn checks(){assert_eq!(gate(3,0,0,0),1);assert_eq!(gate(1,0,24,0),1);assert_eq!(pass(4,5,1,2),0);assert_eq!(pass(4,5,1,1),1);assert_eq!(pass(6,6,0,0),0);assert!(priority(1,5,1,2)>priority(4,5,0,0));}
