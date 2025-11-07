import express, {json} from 'express'
import router from './routes/routes'
import cors from 'cors'
  
function createApp () {
  const app = express();

  app.use( json() );//converte tudo que está no corpo para json
  app.use( "/api", router );
  const corsOptions = {
    origin: 'http://sitesimulado.com.br',
    methods: ["GET"],
  }
  app.use(cors(corsOptions))//Se definir o link dentro dele, somente esse link poderá usar o link
  return app
}

export default createApp;
