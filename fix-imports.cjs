const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf-8');
code = code.replace(/} from ' User,\nShoppingCart,\n} from 'lucide-react';/g, ", User, ShoppingCart } from 'lucide-react';");
fs.writeFileSync('src/App.tsx', code);
console.log('Fixed imports');
