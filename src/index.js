import express from 'express';
import serverlessApp from '../dist/serverless.mjs';

const app = express();
app.use(serverlessApp);

export default app;
