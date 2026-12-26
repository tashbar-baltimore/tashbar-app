# DIAG-FLIGHT-TURN-R15: cut flight.js down to its pilot section (2d, where run 15 failed): python3 make-pilot-probe.py v2/tests/flight.js v2/tests/flpilot.js
import sys
s = open(sys.argv[1]).read()
h = s[:s.index('  try {\n') + len('  try {\n')]; b = s[s.index('    /* 2d. GAME LOOP FIRST'):s.index('    /* 2e. THE FLOOD')]
t = s[s.index("  } catch (e) { out.fails.push('Valley Flight page:"):]
open(sys.argv[2], 'w').write(h + b + t)
