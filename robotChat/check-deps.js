import { writeFileSync } from 'fs';
const lines = [];
lines.push('Node: ' + process.version);
try { await import('express'); lines.push('express: OK'); } catch(e) { lines.push('express: FAIL - ' + e.message); }
try { await import('nodemailer'); lines.push('nodemailer: OK'); } catch(e) { lines.push('nodemailer: FAIL - ' + e.message); }
try { await import('cors'); lines.push('cors: OK'); } catch(e) { lines.push('cors: FAIL - ' + e.message); }
writeFileSync('check-result.txt', lines.join('\n'), 'utf-8');
