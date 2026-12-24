// One JSON request per line. No browser, shell, model download or network access.
import {createInterface} from 'node:readline';
import {verifyIntent} from '../dist/intent.js';
for await(const line of createInterface({input:process.stdin})){
  try { console.log(JSON.stringify(verifyIntent(JSON.parse(line)))) }
  catch { console.log(JSON.stringify({error:'invalid_intent_input'}));process.exitCode=1 }
}
