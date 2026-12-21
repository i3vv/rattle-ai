import http from 'node:http';
import worker from './index.js';

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, `http://${req.headers.host || '127.0.0.1:8787'}`);
    const webReq = new Request(url, {
      method: req.method,
      headers: req.headers,
    });

    const env = {
      THAT_DEV_API: "https://that.dev/api/v1/projects.json"
    };

    const workerRes = await worker.fetch(webReq, env, {});

    res.statusCode = workerRes.status;
    workerRes.headers.forEach((val, key) => {
      res.setHeader(key, val);
    });

    const body = await workerRes.arrayBuffer();
    res.end(Buffer.from(body));
  } catch (err) {
    res.statusCode = 500;
    res.end(`Internal Server Error: ${err.message}`);
  }
});

const PORT = process.env.PORT || 8787;
server.listen(PORT, () => {
  console.log(`Local dev server listening at http://127.0.0.1:${PORT}`);
});
