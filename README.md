<div align="center">

<img src="https://raw.githubusercontent.com/victorrmorenoo/qualiflow/main/FrontEnd/public/favicon.svg" width="88" height="88" alt="Símbolo do Qualiflow">

# Qualiflow

**Controle de qualidade de garrafas PET de 2 litros**

Da inspeção ao painel, acompanhe a conformidade da produção com dados reais.

![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white)
![Java](https://img.shields.io/badge/Java-17-ED8B00?style=flat-square)
![Spring Boot](https://img.shields.io/badge/Spring_Boot-4-6DB33F?style=flat-square&logo=springboot&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-4479A1?style=flat-square&logo=mysql&logoColor=white)

[Conheça o projeto](#sobre-o-projeto) · [Funcionalidades](#funcionalidades) · [Executar localmente](#executar-localmente) · [API](#api) · [Equipe](#equipe)

</div>

---

## Acesse a demonstração

**[Abrir o Qualiflow](http://qualiflow-test.s3-website-us-east-1.amazonaws.com/)**

Frontend publicado no **Amazon S3**, API no **Amazon EC2** e banco MySQL no **Amazon RDS**. O endereço da API configurado nesta versão é `http://3.234.158.219:8080`.

### Contas de demonstração

| Perfil | E-mail | Senha de demonstração |
| --- | --- | --- |
| Gestor | `gestor@qualiflow.test` | `gestor123` |
| Funcionário | `funcionario@qualiflow.test` | `funcionario123` |

O acesso é simulado no React com duas contas fixas. O `sessionStorage` guarda o perfil na aba e permite recuperar a tela após atualizar a página. Ao sair, esse registro é apagado.

O gestor pode abrir um formulário demonstrativo de cadastro, preencher nome, sobrenome, e-mail, senha e cargo e receber uma confirmação local. As contas disponíveis para entrar continuam sendo as duas da tabela.

As credenciais são públicas e destinadas à apresentação acadêmica. O acesso publicado usa HTTP. Utilize dados fictícios no formulário.

## Sobre o projeto

O Qualiflow é uma plataforma web para acompanhar inspeções de garrafas PET de 2 litros. O painel reúne indicadores de qualidade, histórico das medições e uma estimativa do custo do material das amostras inspecionadas.

Desenvolvido como **Projeto Integrador do 2º semestre de Análise e Desenvolvimento de Sistemas**, o sistema atende ao cenário da empresa fictícia **Insight Manufacturing Group**, do setor de transformação de polímeros.

A base de referência contém **5.000 registros de inspeção**, com horário, linha de sopro, turno, classificação e medidas físicas de cada garrafa.

## Funcionalidades

| Área | O que você pode fazer |
| --- | --- |
| **Acesso demonstrativo** | Escolher o perfil por duas contas fixas, manter o perfil ao atualizar a aba e sair |
| **Cadastro demonstrativo** | Abrir e preencher o formulário pelo perfil gestor, com confirmação local |
| **Filtros** | Combinar período, turno, linha de produção e conformidade |
| **Indicadores** | Consultar quantidade de garrafas, conformidade, atenção e reprovação |
| **Medições** | Alternar a medida exibida no gráfico e na tabela |
| **Histórico** | Visualizar um ponto por garrafa e consultar as 12 inspeções mais recentes do recorte |
| **Relatórios** | Acompanhar contagens e percentuais do resultado filtrado |
| **Material** | Estimar o custo do PET inspecionado e desperdiçado com um preço por kg editável |
| **Interface** | Usar o painel em desktop e celular, com tabelas de rolagem horizontal |

### Medições disponíveis no gráfico

- Massa, em gramas.
- Espessura do corpo e do ombro, em milímetros.
- Diâmetro do gargalo e altura, em milímetros.
- Volume útil, em mililitros.

O gráfico preserva todas as medições na linha e reduz os marcadores visíveis em intervalos extensos. As cores dos pontos seguem o status geral da garrafa. As faixas de aceitação configuradas no frontend vieram do protótipo e estão sujeitas à validação da equipe.

### Classificações

| Valor da API | Apresentação no painel |
| --- | --- |
| `Conforme` | Conforme |
| `Revisao` | Atenção |
| `Reprovado` | Fora do padrão |

### Como a estimativa de material funciona

```text
Massa inspecionada em kg = soma de massa_g ÷ 1.000
Custo estimado = massa inspecionada em kg × preço por kg
Custo desperdiçado = massa das garrafas Reprovado em kg × preço por kg
```

Pela regra adotada no projeto, toda garrafa `Reprovado` é considerada descartada. O desperdício já está incluído no custo total estimado do recorte. Os valores representam as garrafas inspecionadas e acompanham os filtros da tela.

## Arquitetura

```mermaid
flowchart LR
    U["Usuário"] --> F["React + Vite no S3"]
    F -->|"HTTP · JSON · filtros"| A["API REST · Spring Boot na EC2"]
    A --> S["Services · Regras de negócio"]
    S --> R["Repositories · Spring Data JPA"]
    R --> B[("MySQL · Amazon RDS")]

    style F fill:#191d35,color:#f1f0f7,stroke:#9b5cff
    style A fill:#191d35,color:#f1f0f7,stroke:#9b5cff
    style B fill:#191d35,color:#f1f0f7,stroke:#9b5cff
```

O backend organiza as requisições em **controllers**, as regras em **services** e o acesso ao banco em **repositories**. As rotas de garrafas retornam os registros de inspeção filtrados.

O acesso demonstrativo e o cadastro são tratados no frontend. A API atual concentra a leitura de garrafas e os filtros. As requisições usam `credentials: 'omit'`, e o CORS permite a origem do site S3. Os perfis do frontend têm finalidade de apresentação.

## Estrutura do repositório

Estrutura da versão atual na branch `main`:

```text
qualiflow/
├── BackEnd/
│   └── qualiflow/
│       ├── pom.xml
│       └── src/main/
│           ├── java/com/senai/projeto/
│           │   ├── config/
│           │   ├── controller/
│           │   ├── enums/
│           │   ├── model/
│           │   ├── repository/
│           │   └── service/
│           └── resources/
└── FrontEnd/
    ├── public/
    ├── src/
    │   ├── components/
    │   ├── services/api.js
    │   └── App.jsx
    ├── package.json
    └── vite.config.js
```

## Executar localmente

Você precisa de um **JDK compatível com Java 17**, **Node.js compatível com o Vite 8**, npm e acesso ao banco MySQL povoado usado pelo projeto.

### 1. Obter a versão integrada

```bash
git clone https://github.com/victorrmorenoo/qualiflow.git
cd qualiflow
```

### 2. Iniciar o backend

Configure os dados da sua conexão MySQL por variáveis de ambiente. No PowerShell:

```powershell
cd BackEnd/qualiflow

$env:SPRING_DATASOURCE_URL = "jdbc:mysql://SEU_HOST:3306/qualiflow"
$env:SPRING_DATASOURCE_USERNAME = "SEU_USUARIO"
$env:SPRING_DATASOURCE_PASSWORD = "SUA_SENHA"

.\mvnw.cmd spring-boot:run
```

A API deve iniciar em `http://localhost:8080`, conectada a um banco com a tabela `garrafas` e suas inspeções.

### 3. Iniciar o frontend

Em outro terminal, na pasta `FrontEnd`:

```bash
npm ci
npm run dev
```

Crie ou confira o arquivo `.env.development`:

```dotenv
VITE_API_URL=/api
```

Abra **http://localhost:5173**. O proxy do Vite encaminha `/api/*` ao backend local e remove o prefixo antes de enviar a requisição. O login de demonstração é resolvido pelo React, e a API é consultada para carregar as inspeções.

### 4. Gerar o build

```bash
npm run build
```

Os arquivos de publicação são gerados em `FrontEnd/dist`.

## API

Rotas do backend, sem o prefixo do proxy:

| Método | Rota | Finalidade |
| --- | --- | --- |
| `GET` | `/garrafas` | Consultar inspeções com filtros opcionais |
| `GET` | `/garrafas/{id}` | Consultar uma inspeção pelo identificador |

<details>
<summary><strong>Consultar parâmetros e exemplos de filtros</strong></summary>

| Parâmetro | Valores |
| --- | --- |
| `periodo` | `HOJE`, `ULTIMOS_7_DIAS`, `ULTIMOS_30_DIAS`, `PERSONALIZADO` |
| `turno` | `Manhã`, `Tarde`, `Noite` |
| `linha` | `Sopro_01`, `Sopro_02`, `Sopro_03`, `Sopro_04` |
| `status` | `Conforme`, `Revisao`, `Reprovado` |
| `dataInicio` e `dataFim` | Datas no formato `AAAA-MM-DD`, exigidas no período personalizado |

Os períodos rápidos incluem hoje. O intervalo personalizado inclui os dois dias selecionados. Filtros omitidos permitem todas as opções daquele campo, e os filtros enviados são combinados por **E**.

```http
GET /garrafas?linha=Sopro_01&turno=Tarde&status=Reprovado
```

```http
GET /garrafas?periodo=PERSONALIZADO&dataInicio=2026-02-01&dataFim=2026-02-10
```

Uma consulta válida retorna `200` com uma lista JSON, inclusive vazia. Um período personalizado com data ausente ou invertida retorna `400`.

</details>

## Publicação na AWS

| Componente | Serviço | Situação |
| --- | --- | --- |
| Frontend React | Amazon S3 | Publicado como site estático |
| API Spring Boot | Amazon EC2 | Publicada na porta `8080` |
| Banco MySQL | Amazon RDS | Base de inspeções usada pela API |

### Atualizar o frontend no S3

Em `FrontEnd/.env.production`, configure o endereço público da API:

```dotenv
VITE_API_URL=http://3.234.158.219:8080
```

Gere o build na pasta `FrontEnd`:

```bash
npm ci
npm run build
```

Envie o **conteúdo de `dist` à raiz do bucket**, com `index.html`, `favicon.svg` e `assets` diretamente nela. Publique os novos assets antes do `index.html`.

O Vite incorpora `VITE_API_URL` durante o build. Se o endereço público da EC2 mudar, atualize a variável, gere novamente e publique o novo conteúdo.

Em produção, o navegador chama a EC2 diretamente. O prefixo `/api` e o proxy do Vite atendem ao desenvolvimento local.

### Atualizar a API na EC2

Na pasta `BackEnd/qualiflow`, gere o JAR:

```powershell
.\mvnw.cmd clean package -DskipTests
```

Esse comando gera o pacote pulando a execução dos testes. Envie `target/qualiflow-0.0.1-SNAPSHOT.jar` à EC2. Configure a conexão MySQL no ambiente, encerre a versão anterior e execute:

```bash
java -jar qualiflow-0.0.1-SNAPSHOT.jar
```

O Java da instância precisa ser compatível com o projeto. A configuração de rede deve permitir as chamadas à API e a conexão da EC2 ao banco.

### Comunicação entre S3 e EC2

O backend permite a origem:

```text
http://qualiflow-test.s3-website-us-east-1.amazonaws.com
```

O frontend consulta a API sem cookies de autenticação. Se o endereço do site mudar, ajuste também o CORS do backend.

## Equipe

| Integrante | Área |
| --- | --- |
| **Karen Tibério** | Cloud |
| **Luana Canto** | DevOps e Ciência de Dados |
| **Steffany Camargo** | Frontend |
| **Victor Moreno** | Backend |

---

<div align="center">
<strong>Qualiflow</strong><br>
Projeto Integrador · Análise e Desenvolvimento de Sistemas
</div>
