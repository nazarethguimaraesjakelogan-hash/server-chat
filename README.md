# Chat de Rediscovered Maps

Para testar localmente, instale Node.js, execute `npm install` e depois `npm start`.

No Render, publique esta pasta como repositório no GitHub. Crie um Web Service com runtime Node, Build Command `npm install`, Start Command `npm start` e plano Free para testes. Se o servidor estiver em uma subpasta do repositório, informe essa pasta em Root Directory.

Depois do deploy, copie o endereço HTTPS do serviço. No jogo, abra Chat, cole o endereço e conecte.

O chat usa nomes temporários e mantém apenas as últimas 60 mensagens na memória. As mensagens somem quando o serviço reinicia. Para disponibilizar ao público, ainda são necessários recursos de moderação, privacidade e contas apropriados.
