# Level 6 math answer checks
Each script runs every generator of one lesson 4,000 times and works each answer again on its own.

    node docs/v2-all/program/l6-checks/chkdec.js v2/app/g6-math/dec7.js
    node docs/v2-all/program/l6-checks/chkfrac.js v2/app/g6-math/frac7.js
    node docs/v2-all/program/l6-checks/chkexpr.js v2/app/g6-math/expr7.js
    node docs/v2-all/program/l6-checks/chkeq.js v2/app/g6-math/eq7.js

Each prints `items N bad 0` when every answer is right.
