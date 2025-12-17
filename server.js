import express from 'express';
import { createBareServer } from '@titaniumnetwork-dev/bare-server-node';
import { uvPath } from '@titaniumnetwork-dev/ultraviolet';
import path from 'path';
import { fileURLToPath } from 'url';


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);


const app = express();
const bare = createBareServer('/bare/');


app.use(express.static(path.join(__dirname, 'public')));
app.use(uvPath);


app.use((req, res) => {
if (bare.shouldRoute(req)) {
bare.routeRequest(req, res);
} else {
res.sendFile(path.join(__dirname, 'public/index.html'));
}
});


const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
console.log('UV running on port ' + PORT);
});