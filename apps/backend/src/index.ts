import express from 'express';
import swaggerUi from 'swagger-ui-express';
import swaggerDocument from './Swagger/sample.json' with { type: 'json' };

const app = express();
app.disable('x-powered-by');
app.use('/swagger', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

const port = 3000;

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
