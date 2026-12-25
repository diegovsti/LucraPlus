// Lucra+ UI/UX v2 — fonte única do desenho e do mapa de navegação.
const THEMES={
 light:{bg:'#F5F7F6',surface:'#FFFFFF',ink:'#111827',muted:'#52645D',line:'#DDE6E1',soft:'#E6F5ED',brand:'#087F5B',accent:'#087F5B',highlight:'#10B981',on:'#FFFFFF',hero:'#103D32',heroText:'#C4E9D8',danger:'#B91C1C',warn:'#9A5909'},
 dark:{bg:'#101A17',surface:'#192923',ink:'#F3F7F5',muted:'#A9BCB3',line:'#34483F',soft:'#23483A',brand:'#087F5B',accent:'#49D9A2',on:'#FFFFFF',hero:'#103D32',heroText:'#C4E9D8',danger:'#FCA5A5',warn:'#FCD34D'}
};
const S=[]; const add=(id,group,title,sub,type,data={})=>S.push({id,group,title,sub,type,...data});
const fields=(...a)=>a.map(x=>typeof x==='string'?[x,'']:x);
const rows=(...a)=>a;
add('splash','Acesso','Lucra+','Venda melhor. Lucre mais.','splash',{next:'welcome'});
add('welcome','Acesso','Preço certo, lucro real.','Descubra o valor ideal para vender cada produto.','intro',{step:1,art:'pricing',next:'welcome2'});
add('welcome2','Acesso','Conheça cada custo.','Frete, taxas e embalagens entram na conta.','intro',{step:2,art:'cost',next:'welcome3'});
add('welcome3','Acesso','Seu negócio no controle.','Acompanhe vendas, estoque e resultados em um só lugar.','intro',{step:3,art:'sales',next:'welcome4'});
add('welcome4','Acesso','Experimente por 3 dias.','Acesso completo por 72 horas, sem cartão e sem cobrança automática.','intro',{step:4,art:'trial',next:'signup'});
add('login','Acesso','Bem-vindo de volta','Acesse sua conta Lucra+','auth',{fields:fields(['E-mail','diego@exemplo.com'],['Senha','••••••••']),cta:'Entrar',next:'home',links:[['Esqueci minha senha','forgot'],['Criar minha conta','signup']]});
add('signup','Acesso','Crie sua conta','Comece o teste grátis de 3 dias.','auth',{fields:fields(['Nome','Diego Souza'],['E-mail','diego@exemplo.com'],['Senha','••••••••']),cta:'Criar conta',next:'verify',links:[['Já tenho conta','login']]});
add('forgot','Acesso','Recuperar senha','Enviaremos um link para seu e-mail.','auth',{fields:fields(['E-mail','diego@exemplo.com']),cta:'Enviar link',next:'reset',links:[['Voltar ao login','login']]});
add('reset','Acesso','Nova senha','Escolha uma senha segura.','auth',{fields:fields(['Nova senha','••••••••'],['Confirme a senha','••••••••']),cta:'Salvar senha',next:'login'});
add('verify','Acesso','Confirme seu e-mail','Abra o link de confirmação para ativar sua conta.','state',{status:'E-mail enviado',detail:'diego@exemplo.com',cta:'Já confirmei',next:'business',secondary:['Reenviar e-mail','verify']});
add('business','Acesso','Seu negócio','Personalize sua experiência.','form',{fields:fields(['Nome do negócio','Minha loja'],['Segmento','Cosméticos e perfumaria']),cta:'Começar teste',next:'trial'});
add('trial','Assinatura','Seu teste começou','Explore todos os recursos do Lucra+.','state',{status:'72 horas de acesso',detail:'Sem cartão • sem cobrança automática',cta:'Ir para o Lucra+',next:'home',secondary:['Ver planos','plans']});
add('home','Principal','Olá, Diego!','Veja como seu negócio está hoje.','dashboard',{nav:'home'});
add('calculators','Precificação','Calculadoras','Escolha como deseja formar seu preço.','menu',{nav:'calculators',rows:rows(['Precificação rápida','Custo, frete e markup','quick','calculator'],['Margem desejada','Defina o lucro sobre a venda','margin','percent'],['Preço mínimo','Encontre o ponto de equilíbrio','minimum','target'],['Precificação avançada','Todos os custos e taxas','advanced','sliders'],['Rateio de frete','Distribua entre produtos','freight','package'],['Comparar cenários','Simule diferentes percentuais','scenarios','chart'],['Descontos','Calcule promoções','discount','tag'],['Marketplaces','Compare canais','market','cart'],['Formas de pagamento','Pix, débito e crédito','payment','card'],['Histórico','Cálculos recentes','history','clock'])});
add('quick','Precificação','Precificação rápida','Descubra seu preço ideal.','calc',{nav:'calculators',mode:'markup',next:'result'});
add('margin','Precificação','Margem desejada','Calcule a partir da margem sobre a venda.','calc',{nav:'calculators',mode:'margin',next:'resultMargin'});
add('minimum','Precificação','Preço mínimo','Cubra os custos e taxas informados.','calc',{nav:'calculators',mode:'minimum',next:'resultMinimum'});
add('advanced','Precificação','Precificação avançada','Detalhe os custos de comercialização.','form',{fields:fields(['Mercadoria (un.)','R$ 92,90'],['Quantidade','5'],['Frete total','R$ 30,00'],['Embalagem por unidade','R$ 2,00'],['Taxas sobre a venda','5%'],['Margem desejada','30%']),cta:'Calcular preço',next:'advancedResult'});
add('advancedResult','Precificação','Resultado avançado','Com margem de 30% e taxa de 5%.','result',{price:'R$ 155,24',cost:'R$ 100,90',profit:'R$ 46,58',margin:'30,00%',next:'productNew'});
add('result','Precificação','Seu preço de venda','Simulação • Liberté 100 ml','result',{price:'R$ 148,35',cost:'R$ 98,90',profit:'R$ 49,45',margin:'33,33%',next:'productNew'});
add('resultMargin','Precificação','Resultado por margem','Simulação • Liberté 100 ml','result',{price:'R$ 152,16',cost:'R$ 98,90',profit:'R$ 45,65',margin:'30,00%',next:'productNew'});
add('resultMinimum','Precificação','Preço de equilíbrio','Simulação • taxa de venda de 5%.','result',{price:'R$ 104,11',cost:'R$ 98,90',profit:'R$ 0,00',margin:'0,00%',next:'productNew'});
add('scenarios','Precificação','Comparar cenários','Custo unitário de R$ 98,90 • sem taxas','scenarios',{next:'result'});
add('discount','Precificação','Simular desconto','Proteja sua margem em promoções.','form',{fields:fields(['Preço atual','R$ 149,90'],['Custo unitário','R$ 98,90'],['Desconto','10%'],['Taxas','0%']),cta:'Ver simulação',next:'discountResult'});
add('discountResult','Precificação','Resultado do desconto','Preço de R$ 149,90 com 10% de desconto.','result',{price:'R$ 134,91',cost:'R$ 98,90',profit:'R$ 36,01',margin:'26,69%',next:'history'});
add('market','Precificação','Marketplaces','Taxas ilustrativas, editáveis pelo usuário.','form',{fields:fields(['Canal','Mercado Livre'],['Custo base','R$ 98,90'],['Comissão','16%'],['Tarifa fixa','R$ 0,00'],['Margem desejada','25%']),cta:'Simular canal',next:'marketResult'});
add('marketResult','Precificação','Resultado por canal','Comissão ilustrativa de 16%.','result',{price:'R$ 167,63',cost:'R$ 98,90',profit:'R$ 41,91',margin:'25,00%',next:'history'});
add('payment','Precificação','Formas de pagamento','Compare taxas configuradas por você.','listing',{rows:rows(['Pix','R$ 149,90 • taxa 0%','result','card'],['Débito','R$ 152,96 • taxa 2%','paymentEdit','card'],['Crédito à vista','R$ 157,79 • taxa 5%','paymentEdit','card'],['Crédito parcelado','Configurar taxa','paymentEdit','card']),cta:'Editar taxas',next:'paymentEdit'});
add('paymentEdit','Precificação','Perfil de taxas','Salve suas condições comerciais.','form',{fields:fields(['Nome','Maquininha A'],['Débito','2%'],['Crédito à vista','5%'],['Crédito parcelado','8%']),cta:'Salvar perfil',next:'payment'});
add('history','Precificação','Histórico de cálculos','Reutilize suas simulações.','listing',{rows:rows(['Liberté 100 ml','R$ 148,35 • margem 33,33%','result','calculator'],['Kit cosméticos','R$ 89,90 • simulação anterior','quick','calculator']),cta:'Novo cálculo',next:'quick'});
add('products','Produtos','Produtos','Seu catálogo comercial.','listing',{nav:'products',search:true,rows:rows(['Liberté 100 ml','R$ 149,90 • 5 em estoque','productDetail','bottle'],['Kit cosméticos','R$ 89,90 • 12 em estoque','productDetail','package'],['Camiseta básica','R$ 59,90 • 3 em estoque','productDetail','shirt']),cta:'Novo produto',next:'productNew'});
add('productNew','Produtos','Novo produto','Cadastre ou aproveite uma precificação.','form',{fields:fields(['Nome','Liberté 100 ml'],['Categoria','Perfumes'],['SKU','LIB-100'],['Custo unitário','R$ 98,90'],['Preço de venda','R$ 149,90'],['Estoque inicial','5']),cta:'Salvar produto',next:'productDetail'});
add('productDetail','Produtos','Liberté 100 ml','Perfumes • SKU LIB-100','product',{next:'productEdit'});
add('productEdit','Produtos','Editar produto','Atualize seu catálogo.','form',{fields:fields(['Nome','Liberté 100 ml'],['Categoria','Perfumes'],['Preço de venda','R$ 149,90'],['Estoque mínimo','2']),cta:'Salvar alterações',next:'productDetail'});
add('categories','Produtos','Categorias','Organize seu catálogo.','listing',{rows:rows(['Perfumes','8 produtos','products','tag'],['Cosméticos','12 produtos','products','tag'],['Vestuário','3 produtos','products','tag']),cta:'Nova categoria',next:'categoryNew'});
add('categoryNew','Produtos','Nova categoria','Crie um grupo para seus produtos.','form',{fields:fields(['Nome','Acessórios']),cta:'Salvar categoria',next:'categories'});
add('suppliers','Compras','Fornecedores','Cadastre seus parceiros.','listing',{rows:rows(['Fornecedor A','Compras recentes','purchases','package'],['Fornecedor B','Sem compras recentes','purchases','package']),cta:'Novo fornecedor',next:'supplierNew'});
add('supplierNew','Compras','Novo fornecedor','Dados básicos do parceiro.','form',{fields:fields(['Nome','Fornecedor A'],['Telefone','(75) 99999-0000'],['E-mail (opcional)','contato@exemplo.com']),cta:'Salvar fornecedor',next:'suppliers'});
add('customers','Vendas','Clientes','Gerencie seus contatos.','listing',{rows:rows(['Cliente A','2 vendas','sales','user'],['Cliente B','1 venda','sales','user']),cta:'Novo cliente',next:'customerNew'});
add('customerNew','Vendas','Novo cliente','Cadastro opcional para suas vendas.','form',{fields:fields(['Nome','Cliente A'],['Telefone','(75) 99999-0000'],['E-mail (opcional)','cliente@exemplo.com']),cta:'Salvar cliente',next:'customers'});
add('purchases','Compras','Compras','Acompanhe seus investimentos.','listing',{rows:rows(['Compra 001','R$ 494,50 • 5 unidades','purchaseReview','package'],['Compra 002','R$ 280,00 • 8 unidades','purchaseReview','package']),cta:'Nova compra',next:'purchaseNew'});
add('purchaseNew','Compras','Nova compra','Registre os produtos adquiridos.','form',{fields:fields(['Fornecedor','Fornecedor A'],['Produto','Liberté 100 ml'],['Quantidade','5'],['Custo unitário','R$ 92,90'],['Frete total','R$ 30,00']),cta:'Distribuir frete',next:'freight'});
add('freight','Compras','Rateio de frete','Distribua o custo da entrega.','freight',{next:'purchaseReview'});
add('purchaseReview','Compras','Revisar compra','Confira antes de registrar a entrada.','summary',{metrics:[['Mercadorias','R$ 464,50'],['Frete','R$ 30,00'],['Custo por unidade','R$ 98,90'],['Total investido','R$ 494,50']],cta:'Confirmar compra',next:'inventory'});
add('inventory','Estoque','Estoque','Visão das quantidades disponíveis.','listing',{rows:rows(['Liberté 100 ml','5 un. • custo R$ 98,90','productDetail','bottle'],['Kit cosméticos','12 un. • estoque regular','productDetail','package'],['Camiseta básica','3 un. • estoque baixo','productDetail','shirt']),cta:'Ajustar estoque',next:'stockEdit'});
add('stockEdit','Estoque','Ajuste de estoque','Registre uma movimentação.','form',{fields:fields(['Produto','Liberté 100 ml'],['Tipo','Entrada'],['Quantidade','2'],['Motivo','Inventário']),cta:'Registrar ajuste',next:'movements'});
add('movements','Estoque','Movimentações','Histórico de entradas e saídas.','listing',{rows:rows(['Entrada de compra','+5 unidades • Liberté','purchaseReview','package'],['Saída por venda','−1 unidade • Liberté','saleDetail','cart'],['Ajuste','+2 unidades • Liberté','stockEdit','sliders']),cta:'Voltar ao estoque',next:'inventory'});
add('sales','Vendas','Vendas','Acompanhe suas vendas realizadas.','listing',{nav:'sales',rows:rows(['Venda #001','R$ 149,90 • Concluída','saleDetail','cart'],['Venda #002','R$ 89,90 • Pendente','saleDetail','cart']),cta:'Nova venda',next:'saleNew'});
add('saleNew','Vendas','Nova venda','Selecione os itens e a forma de pagamento.','form',{fields:fields(['Produto','Liberté 100 ml'],['Quantidade','1'],['Preço unitário','R$ 149,90'],['Desconto','R$ 0,00'],['Pagamento','Pix']),cta:'Revisar venda',next:'saleReview'});
add('saleReview','Vendas','Revisar venda','Confirme os valores registrados.','summary',{metrics:[['Total da venda','R$ 149,90'],['Custo da mercadoria','R$ 98,90'],['Taxas','R$ 0,00'],['Contribuição','R$ 51,00']],cta:'Confirmar venda',next:'saleDetail'});
add('saleDetail','Vendas','Venda #001','Concluída • pagamento externo via Pix.','summary',{metrics:[['Receita','R$ 149,90'],['Custo','R$ 98,90'],['Contribuição','R$ 51,00'],['Margem','34,02%']],cta:'Ver vendas',next:'sales',secondary:['Registrar devolução','returns']});
add('returns','Vendas','Devolução','Registre uma movimentação compensatória.','form',{fields:fields(['Venda','001'],['Quantidade','1'],['Motivo','Devolução solicitada']),cta:'Confirmar devolução',next:'sales'});
add('expenses','Financeiro','Despesas','Controle os gastos do seu negócio.','listing',{rows:rows(['Internet','R$ 99,90 • Fixa','expenseNew','card'],['Embalagens','R$ 45,00 • Variável','expenseNew','package'],['Marketing','R$ 120,00 • Eventual','expenseNew','chart']),cta:'Nova despesa',next:'expenseNew'});
add('expenseNew','Financeiro','Nova despesa','Não repita despesas já incluídas no custo.','form',{fields:fields(['Descrição','Internet'],['Categoria','Despesas fixas'],['Valor','R$ 99,90'],['Vencimento','10/01/2027'],['Recorrência','Mensal']),cta:'Salvar despesa',next:'expenses'});
add('receivables','Financeiro','Contas a receber','Acompanhe os valores pendentes.','listing',{rows:rows(['Cliente A','R$ 150,00 • vence 10/01','receipt','user'],['Cliente B','R$ 90,00 • vence 15/01','receipt','user']),cta:'Registrar recebimento',next:'receipt'});
add('receipt','Financeiro','Recebimento','Registre pagamentos totais ou parciais.','form',{fields:fields(['Conta','Cliente A'],['Valor recebido','R$ 150,00'],['Forma de pagamento','Pix'],['Data','10/01/2027']),cta:'Confirmar recebimento',next:'receivables'});
add('goals','Financeiro','Metas financeiras','Acompanhe seu progresso mensal.','goals',{next:'goalNew'});
add('goalNew','Financeiro','Nova meta','Defina um objetivo para seu negócio.','form',{fields:fields(['Tipo de meta','Lucro mensal'],['Valor','R$ 3.000,00'],['Período','Janeiro de 2027']),cta:'Salvar meta',next:'goals'});
add('breakeven','Financeiro','Ponto de equilíbrio','Estime quantas unidades cobrem seus custos.','form',{fields:fields(['Despesas fixas','R$ 500,00'],['Contribuição unitária','R$ 51,00']),cta:'Ver resultado',next:'breakevenResult'});
add('breakevenResult','Financeiro','Equilíbrio mensal','Com contribuição unitária de R$ 51,00.','summary',{metrics:[['Despesas fixas','R$ 500,00'],['Vendas necessárias','10 unidades'],['Contribuição estimada','R$ 510,00']],cta:'Ver metas',next:'goals'});
add('reports','Financeiro','Relatórios','Acompanhe seus indicadores.','reports',{next:'export'});
add('export','Financeiro','Exportar relatório','Selecione um formato para compartilhar.','menu',{rows:rows(['PDF','Relatório para impressão','reportDone','file'],['CSV','Dados tabulares','reportDone','file'],['Excel','Planilha editável','reportDone','file'])});
add('reportDone','Financeiro','Relatório pronto','Prévia do estado de sucesso da exportação.','state',{status:'Exportação concluída',detail:'No aplicativo real, o arquivo será gerado localmente.',cta:'Voltar aos relatórios',next:'reports'});
add('more','Principal','Mais','Ferramentas para o seu negócio.','menu',{nav:'more',rows:rows(['Compras','Aquisições e rateios','purchases','package'],['Estoque','Entradas e saídas','inventory','package'],['Despesas','Gastos do negócio','expenses','card'],['Contas a receber','Recebimentos','receivables','card'],['Metas','Acompanhe objetivos','goals','target'],['Relatórios','Indicadores e exportação','reports','chart'],['Fornecedores','Seus parceiros','suppliers','user'],['Clientes','Seus contatos','customers','user'],['Categorias','Organize produtos','categories','tag'],['Configurações','Conta e preferências','settings','settings'])});
add('settings','Configurações','Configurações','Personalize o aplicativo.','menu',{rows:rows(['Meu perfil','Dados pessoais','profile','user'],['Meu negócio','Dados comerciais','business','package'],['Aparência','Claro, escuro ou sistema','appearance','moon'],['Notificações','Preferências','notifications','bell'],['Sincronização','Dados offline','sync','cloud'],['Segurança','Senha e sessões','security','lock'],['Minha assinatura','Plano e cobranças','subscription','card'],['Privacidade','Exportar ou excluir conta','privacy','lock'],['Sair','Encerrar sessão','login','exit'])});
add('profile','Configurações','Meu perfil','Atualize seus dados.','form',{fields:fields(['Nome','Diego Souza'],['E-mail','diego@exemplo.com']),cta:'Salvar perfil',next:'settings'});
add('appearance','Configurações','Aparência','Escolha seu tema preferido.','menu',{rows:rows(['Claro','Tema padrão diurno','@light:home','sun'],['Escuro','Menos brilho à noite','@dark:home','moon'],['Sistema','Usar preferência do dispositivo','settings','settings'])});
add('notifications','Configurações','Notificações','Escolha os avisos importantes.','toggles',{items:['Teste e assinatura','Estoque baixo','Metas atingidas','Despesas e recebimentos','Sincronização'],next:'settings'});
add('sync','Configurações','Sincronização','Seus dados podem ser usados offline.','summary',{metrics:[['Status','Sincronizado'],['Última atualização','Hoje, 09:41'],['Operações pendentes','0']],cta:'Sincronizar agora',next:'settings'});
add('security','Configurações','Segurança','Proteja sua conta.','menu',{rows:rows(['Alterar senha','Atualize sua credencial','reset','lock'],['Dispositivos','Gerenciar sessões','devices','user'],['Biometria','Preferência local','notifications','lock'])});
add('devices','Configurações','Dispositivos','Sessões autorizadas na conta.','listing',{rows:rows(['Este dispositivo','Sessão atual','security','user']),cta:'Voltar',next:'security'});
add('privacy','Configurações','Privacidade','Controle seus dados pessoais.','menu',{rows:rows(['Exportar meus dados','Baixar uma cópia','export','file'],['Excluir conta','Solicitar exclusão','deleteAccount','lock'])});
add('deleteAccount','Configurações','Excluir conta','Esta ação requer confirmação.','state',{status:'Revise antes de continuar',detail:'A exclusão será tratada conforme os termos e a política de retenção.',cta:'Voltar à privacidade',next:'privacy'});
add('trialEnd','Assinatura','Seu teste terminou','Seus dados continuam disponíveis para consulta.','state',{status:'Teste de 72h encerrado',detail:'Assine para voltar a realizar novas operações.',cta:'Ver planos',next:'plans',secondary:['Consultar dados','home']});
add('plans','Assinatura','Escolha seu plano','Acesso completo, sem anúncios.','plans',{next:'storePayment'});
add('storePayment','Assinatura','Contratar assinatura','Escolha uma opção disponível neste dispositivo.','state',{status:'Pagamento pela loja',detail:'As opções exibidas dependem da plataforma e da elegibilidade para cobrança alternativa.',cta:'Simular confirmação',next:'subActive',secondary:['Restaurar compras','restore']});
add('restore','Assinatura','Restaurar compras','Consulte as compras associadas à sua conta.','state',{status:'Verificação de compra',detail:'Estado de demonstração; nenhuma transação real.',cta:'Voltar aos planos',next:'plans'});
add('subActive','Assinatura','Assinatura ativa','Continue usando todas as ferramentas.','state',{status:'Acesso liberado',detail:'Plano mensal • R$ 15,90',cta:'Ir para o início',next:'home'});
add('subscription','Assinatura','Minha assinatura','Consulte seu plano e cobranças.','summary',{metrics:[['Plano','Mensal'],['Valor','R$ 15,90'],['Status','Ativa'],['Próxima renovação','24/01/2027']],cta:'Gerenciar na origem',next:'storePayment',secondary:['Ver planos','plans']});
add('offline','Estados','Você está offline','Continue usando os recursos disponíveis localmente.','state',{status:'Sem conexão',detail:'As alterações serão sincronizadas quando a internet voltar.',cta:'Continuar offline',next:'home'});
add('empty','Estados','Nenhum produto ainda','Comece cadastrando seu primeiro produto.','state',{status:'Seu catálogo está vazio',detail:'Calcule o preço ou cadastre um produto.',cta:'Cadastrar produto',next:'productNew'});
add('error','Estados','Não foi possível concluir','Tente novamente quando a conexão estiver estável.','state',{status:'Falha de sincronização',detail:'Seus dados locais foram preservados.',cta:'Tentar novamente',next:'sync'});
add('paymentPending','Assinatura','Pagamento pendente','Aguarde a confirmação pela origem da compra.','state',{status:'Aguardando pagamento',detail:'O acesso será liberado após a validação no servidor.',cta:'Consultar assinatura',next:'subscription',secondary:['Voltar aos planos','plans']});
add('paymentFailed','Assinatura','Pagamento não confirmado','Nenhuma cobrança é executada neste protótipo.','state',{status:'Não foi possível confirmar',detail:'Revise sua forma de pagamento ou tente novamente.',cta:'Tentar novamente',next:'storePayment',secondary:['Voltar aos planos','plans']});
add('cancelSub','Assinatura','Cancelar assinatura','Gerencie o cancelamento pelo canal de contratação.','state',{status:'Seu acesso será preservado',detail:'Quando aplicável, o acesso permanece até o fim do período pago.',cta:'Voltar à assinatura',next:'subscription'});
const W=390,H=844;
const icons={home:'M3 10 12 3l9 7v11h-6v-7H9v7H3Z',calculator:'M6 3h12v18H6z M9 7h6 M9 12h1m4 0h1m-6 4h1m4 0h1',package:'M3 7l9-4 9 4v10l-9 4-9-4z M3 7l9 5 9-5 M12 12v9',cart:'M3 4h3l3 13h10l3-10H7 M10 21h1m7 0h1',more:'M5 12h1m5 0h1m5 0h1',percent:'M5 19 19 5 M7 5a2 2 0 1 0 0 4 2 2 0 0 0 0-4 M17 15a2 2 0 1 0 0 4 2 2 0 0 0 0-4',target:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18 M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10 M12 11v2',chart:'M3 3v18h18 M6 16l5-6 4 3 6-8',tag:'M3 4h9l9 9-8 8-10-10z M7 8h1',card:'M3 5h18v14H3z M3 10h18 M6 15h5',clock:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18 M12 7v5l4 2',sliders:'M4 6h16 M4 12h16 M4 18h16 M8 3v6 M16 9v6 M10 15v6',bottle:'M9 3h6v5H9z M7 8h10l2 4v9H5v-9z M8 14h8',shirt:'M8 3l4 3 4-3 6 5-3 5-3-2v10H8V11l-3 2-3-5z',user:'M12 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8 M4 21v-2a8 8 0 0 1 16 0v2',file:'M6 3h8l4 4v14H6z M14 3v5h4 M9 12h6 M9 16h6',settings:'M12 3v3m0 12v3M3 12h3m12 0h3M5.6 5.6l2 2m8.8 8.8 2 2M5.6 18.4l2-2m8.8-8.8 2-2 M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8',moon:'M20 15A9 9 0 0 1 9 4a9 9 0 1 0 11 11z',sun:'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8 M12 2v3m0 14v3M2 12h3m14 0h3',bell:'M5 17h14l-2-3V9a5 5 0 0 0-10 0v5z M10 21h4',cloud:'M6 19h12a4 4 0 0 0 0-8 6 6 0 0 0-11-1 5 5 0 0 0-1 9z',lock:'M5 10h14v11H5z M8 10V7a4 4 0 0 1 8 0v3',exit:'M11 3H4v18h7 M10 12h11m-4-4 4 4-4 4',back:'M15 5l-7 7 7 7',chevron:'M9 5l7 7-7 7',check:'M5 12l5 5L20 7',search:'M10 4a6 6 0 1 0 0 12 6 6 0 0 0 0-12 M15 15l5 5',plus:'M12 5v14M5 12h14',arrow:'M4 12h16m-6-6 6 6-6 6'};
function layout(s,theme){
 const T=THEMES[theme], a=[];
 const R=(x,y,w,h,c,r=0,stroke=null)=>a.push({k:'rect',x,y,w,h,c,r,stroke});
 const X=(x,y,v,size=14,c=T.ink,weight=400,w=0)=>a.push({k:'text',x,y,v,size,c,weight,w});
 const I=(x,y,icon,c=T.muted,size=22)=>a.push({k:'icon',x,y,icon,c,size});
 const A=(x,y,w,h,label,to,kind='primary')=>a.push({k:'button',x,y,w,h,label,to,kind});
 const F=(x,y,w,label,value)=>a.push({k:'field',x,y,w,h:62,label,value:value||'Informe o valor'});
 const L=(x,y,w,row,h=59)=>a.push({k:'row',x,y,w,h,label:row[0],detail:row[1],to:row[2],icon:row[3]||'file'});
 const M=(x,y,w,label,value)=>a.push({k:'metric',x,y,w,h:80,label,value});
 const line=(x,y,w)=>R(x,y,w,1,T.line);
 const hit=(x,y,w,h,to)=>a.push({k:'hit',x,y,w,h,to});
 const navigate=()=>{R(0,766,W,78,T.surface);line(0,766,W);[['home','Início','home'],['calculators','Calcular','calculator'],['products','Produtos','package'],['sales','Vendas','cart'],['more','Mais','more']].forEach((n,i)=>{const active=s.nav===n[0];if(active)R(i*78+17,775,44,30,T.soft,15);I(i*78+28,779,n[2],active?T.accent:T.muted,22);X(i*78+8,811,n[1],11,active?T.ink:T.muted,active?600:400);hit(i*78,766,78,78,n[0]);});R(135,838,120,4,T.ink,2);};
 const action=(label,to)=>A(20,704,350,48,label,to);
 const hero=(y,label,value,detail)=>{R(20,y,350,140,T.hero,20);X(38,y+17,label,13,T.heroText,500);X(38,y+42,value,36,'#FFFFFF',700);X(38,y+105,detail,13,T.heroText,500);};
 const graph=(y,title)=>{R(20,y,350,185,T.surface,16,T.line);X(36,y+13,title,14,T.ink,600);[40,57,49,79,92,112].forEach((h,i)=>{R(45+i*48,y+143-h,25,h,i===5?T.brand:T.soft,5);X(47+i*48,y+151,['Ago','Set','Out','Nov','Dez','Jan'][i],10,T.muted);});};
 const heading=()=>{X(20,15,'9:41',12,T.ink,600);X(311,15,'●  ▰',12,T.ink,600);if(s.group==='Acesso'||s.type==='state'||s.type==='plans'){X(20,47,'lucra+',24,T.accent,700);}else if(s.nav){X(20,47,'lucra+',23,T.accent,700);I(341,48,'bell',T.muted);hit(326,40,44,44,'notifications');}else{I(20,49,'back',T.muted);hit(10,40,48,40,s.group==='Precificação'?'calculators':s.group==='Produtos'?'products':s.group==='Vendas'?'sales':s.group==='Assinatura'?'subscription':'more');X(54,49,'lucra+',19,T.accent,700);}X(20,91,s.title,25,T.ink,700,350);X(20,126,s.sub,13,T.muted,400,350);};
 if(s.type==='splash'){R(0,0,W,H,T.hero);R(145,283,100,100,T.brand,26);[28,43,60].forEach((h,i)=>R(166+i*19,360-h,13,h,'#FFFFFF',3));X(105,408,'lucra+',52,'#FFFFFF',700);X(70,480,s.sub,16,T.heroText,500);A(20,724,350,48,'Começar',s.next);return a;}
 heading();
 switch(s.type){
 case 'intro':{
 R(20,199,350,325,T.soft,24);R(74,232,242,255,T.surface,20,T.line);
 if(s.art==='pricing'){X(94,254,'Preço sugerido',14,T.muted,500);X(94,280,'R$ 148,35',35,T.ink,700);R(94,334,202,12,T.line,6);R(94,334,135,12,T.brand,6);X(94,367,'Custo  R$ 98,90',14,T.muted);X(94,401,'Lucro  R$ 49,45',17,T.ink,600);}
 else if(s.art==='cost'){[['Produto','R$ 92,90'],['Frete','R$ 6,00'],['Custo real','R$ 98,90']].forEach((q,i)=>{X(94,260+i*62,q[0],14,T.muted);X(94,280+i*62,q[1],22,T.ink,600);});}
 else if(s.art==='sales'){X(94,253,'Lucro do mês',14,T.muted);X(94,277,'R$ 2.550',32,T.ink,700);[35,58,47,81,108].forEach((h,i)=>R(96+i*40,450-h,25,h,i===4?T.brand:T.soft,6));}
 else{I(165,260,'clock',T.accent,60);X(115,338,'72 horas',32,T.ink,700);X(98,391,'Acesso completo',18,T.muted,500);}
 for(let i=1;i<=4;i++)R(158+(i-1)*20,571,i===s.step?16:8,8,i===s.step?T.brand:T.line,4);
 action(s.step===4?'Criar minha conta':'Continuar',s.next);A(20,770,350,46,'Já tenho conta','login','secondary'); break;}
 case 'auth':{
 let y=194;s.fields.forEach(f=>{F(20,y,350,...f);y+=82;});A(20,y+16,350,48,s.cta,s.next);
 (s.links||[]).forEach((q,i)=>A(20,y+78+i*48,350,44,q[0],q[1],'secondary'));
 if(s.id==='login'||s.id==='signup'){X(20,665,'Ou use uma conta de acesso',13,T.muted);A(20,692,166,46,'Google','home','secondary');A(204,692,166,46,'Apple','home','secondary');}break;}
 case 'form':s.fields.forEach((f,i)=>F(20,170+i*79,350,...f));action(s.cta,s.next);break;
 case 'dashboard':{
 R(20,166,350,34,T.soft,10);X(32,175,'Teste grátis • 2 dias restantes',12,T.ink,500);X(293,175,'Planos',12,T.accent,600);hit(20,166,350,34,'plans');
 hero(211,'Resultado do mês','R$ 2.550,00','Margem de contribuição 34,0%');
 M(20,364,170,'Faturamento','R$ 7.495');M(200,364,170,'Vendas','50');
 graph(456,'Evolução do faturamento');A(20,656,350,48,'Nova precificação','quick');X(20,717,'Ver relatório',13,T.accent,600);hit(20,711,350,35,'reports');break;}
 case 'menu':case 'listing':{
 let y=174;if(s.search){R(20,y,350,45,T.surface,12,T.line);I(32,y+11,'search');X(64,y+14,'Buscar produto',13,T.muted);y+=56;}
 let h=s.type==='menu'&&s.rows.length>=9?55:64;
 s.rows.forEach((row,i)=>L(20,y+i*h,350,row,h-5));
 if(s.cta)action(s.cta,s.next);break;}
 case 'calc':{
 F(20,174,350,'Custo unitário','R$ 92,90');F(20,246,169,'Quantidade','5');F(201,246,169,'Frete total','R$ 30,00');F(20,318,169,'Outras despesas','R$ 0,00');F(201,318,169,'Taxa de venda',s.mode==='markup'?'0%':'5%');
 R(20,396,350,96,T.surface,14,T.line);X(34,410,s.mode==='markup'?'Markup desejado':s.mode==='margin'?'Margem desejada':'Taxa de venda',14,T.ink,600);X(291,410,s.mode==='markup'?'50%':s.mode==='margin'?'30%':'5%',17,T.accent,700);R(36,452,318,6,T.line,3);R(36,452,s.mode==='markup'?160:100,6,T.brand,3);R(s.mode==='markup'?188:128,444,22,22,T.brand,11);
 let price=s.mode==='markup'?'R$ 148,35':s.mode==='margin'?'R$ 152,16':'R$ 104,11';
 hero(505,'Preço sugerido',price,'Custo unitário R$ 98,90');action('Ver resultado detalhado',s.next);break;}
 case 'result':{
 hero(180,'Preço sugerido',s.price,'Estimativa por unidade');
 M(20,335,170,'Contribuição',s.profit);M(200,335,170,'Margem',s.margin);R(20,430,350,150,T.surface,16,T.line);
 X(36,445,'Composição do preço',15,T.ink,600);let ratio=Math.min(1,Number(s.cost.replace(/[^0-9,]/g,'').replace(',','.'))/Number(s.price.replace(/[^0-9,]/g,'').replace(',','.')));
 R(36,479,318,14,T.soft,7);R(36,479,318*ratio,14,T.brand,7);X(36,508,'Custo base',13,T.muted);X(247,508,s.cost,16,T.ink,600);X(36,538,'Contribuição após taxas',13,T.muted);X(247,538,s.profit,16,T.ink,600);
 A(20,611,350,48,'Salvar no histórico','history','secondary');action('Cadastrar produto',s.next);break;}
 case 'scenarios':{
 R(20,178,350,385,T.surface,16,T.line);X(34,193,'Markup',12,T.muted);X(122,193,'Preço',12,T.muted);X(249,193,'Contribuição',12,T.muted);[20,35,40,50,60,80].forEach((v,i)=>{let y=226+i*50;let p=Math.round(9890*(100+v)/100)/100;if(v===50)R(28,y-7,334,42,T.soft,8);X(34,y,v+'%',15,T.ink,600);X(122,y,p.toFixed(2).replace('.',','),15,T.ink,600);X(257,y,(p-98.9).toFixed(2).replace('.',','),14,T.muted);});action('Selecionar 50%',s.next);break;}
 case 'freight':{
 F(20,174,350,'Frete total','R$ 30,00');F(20,250,350,'Método de rateio','Por quantidade');R(20,334,350,180,T.surface,16,T.line);X(36,350,'Liberté 100 ml',16,T.ink,600);X(36,383,'5 unidades × R$ 92,90',13,T.muted);X(36,421,'Frete por unidade',13,T.muted);X(250,421,'R$ 6,00',16,T.ink,600);X(36,465,'Custo real unitário',13,T.muted);X(242,465,'R$ 98,90',17,T.accent,700);action('Revisar compra',s.next);break;}
 case 'product':{
 R(20,175,350,138,T.soft,18);I(157,192,'bottle',T.accent,78);X(32,325,'Preço de venda',13,T.muted);X(32,345,'R$ 149,90',31,T.ink,700);M(20,399,170,'Custo','R$ 98,90');M(200,399,170,'Margem','34,02%');M(20,492,170,'Estoque','5 unidades');M(200,492,170,'Contribuição','R$ 51,00');A(20,596,350,48,'Recalcular preço','quick','secondary');action('Editar produto',s.next);break;}
 case 'summary':{
 R(20,178,350,Math.max(220,s.metrics.length*69+24),T.surface,18,T.line);s.metrics.forEach((m,i)=>{X(36,196+i*69,m[0],13,T.muted);X(36,218+i*69,m[1],24,T.ink,600);if(i<s.metrics.length-1)line(36,249+i*69,318);});if(s.secondary)A(20,647,350,46,...s.secondary,'secondary');if(s.id==='subscription')A(20,590,350,46,'Cancelar assinatura','cancelSub','secondary');action(s.cta,s.next);break;}
 case 'goals':hero(182,'Meta de lucro • janeiro','R$ 2.550,00','85% de R$ 3.000,00');R(20,341,350,120,T.surface,16,T.line);X(36,357,'Faltam R$ 450,00',20,T.ink,600);R(36,399,318,12,T.line,6);R(36,399,270,12,T.brand,6);X(36,423,'9 vendas de R$ 51 de contribuição',13,T.muted);A(20,480,350,48,'Ponto de equilíbrio','breakeven','secondary');action('Nova meta',s.next);break;
 case 'reports':hero(177,'Resultado operacional','R$ 2.550,00','Período: janeiro de 2027');graph(330,'Vendas por mês');L(20,532,350,['Vendas','Registros por período','sales','cart']);L(20,599,350,['Despesas','Gastos operacionais','expenses','card']);action('Exportar relatório',s.next);break;
 case 'plans':{
 ['Precificação ilimitada','Produtos, estoque e vendas','Relatórios e sincronização'].forEach((v,i)=>{I(22,180+i*32,'check',T.accent,18);X(50,181+i*32,v,14,T.ink);});
 [['Mensal • lançamento','R$ 15,90 / mês','Preço promocional'],['Anual','R$ 149,90 / ano','Economia de 21,4% sobre R$ 15,90/mês']].forEach((v,i)=>{let y=295+i*112;R(20,y,350,100,i===0?T.soft:T.surface,16,i===0?T.accent:T.line);X(36,y+12,v[0],13,T.muted,600);X(36,y+35,v[1],25,T.ink,700);X(36,y+72,v[2],11,T.muted);hit(20,y,350,100,s.next);});
 X(20,534,'O preço oficial mensal previsto é R$ 19,90.',12,T.muted,400,350);X(20,566,'Contratação sujeita às opções da plataforma.',12,T.muted,400,350);action('Continuar',s.next);A(20,770,350,44,'Restaurar compras','restore','secondary');break;}
 case 'state':{
 R(137,210,116,116,T.soft,58);I(164,237,s.id==='offline'?'cloud':s.id==='trialEnd'?'clock':s.id==='error'?'cloud':s.id==='deleteAccount'?'lock':'check',T.accent,62);X(20,358,s.status,27,T.ink,700,350);X(20,410,s.detail,15,T.muted,400,350);if(s.id==='storePayment'){A(20,514,350,46,'Ver pagamento pendente','paymentPending','secondary');A(20,568,350,46,'Ver pagamento não confirmado','paymentFailed','secondary');}if(s.id==='trial'){A(20,566,350,46,'Prévia do teste expirado','trialEnd','secondary');}action(s.cta,s.next);if(s.secondary)A(20,770,350,44,...s.secondary,'secondary');break;}
 case 'toggles':s.items.forEach((v,i)=>{R(20,178+i*65,350,56,T.surface,12,T.line);X(34,197+i*65,v,14,T.ink,500);R(307,192+i*65,47,26,T.brand,13);R(330,195+i*65,20,20,'#FFFFFF',10);});action('Salvar preferências',s.next);break;
 }
 if(s.nav)navigate();else if(!['intro','auth','plans','state'].includes(s.type)) {R(135,837,120,4,T.ink,2);}
 return a;
}
const WEB=[
 {id:'adminDash',title:'Visão geral',sub:'Acompanhe a saúde comercial do Lucra+.',type:'dashboard'},
 {id:'adminUsers',title:'Usuários',sub:'Contas, testes e assinantes.',type:'table',cols:['Nome','E-mail','Plano','Status','Cadastro'],data:[['Diego Souza','diego@exemplo.com','Mensal','Ativo','24/12/2026'],['Ana Lima','ana@exemplo.com','Teste','Em teste','24/12/2026'],['Paulo Silva','paulo@exemplo.com','Anual','Ativo','22/12/2026']]},
 {id:'adminSubs',title:'Assinaturas',sub:'Gerencie os planos e os direitos de acesso.',type:'table',cols:['Assinante','Plano','Origem','Valor','Status'],data:[['Diego Souza','Mensal','Asaas','R$ 15,90','Ativa'],['Ana Lima','Teste','Servidor','R$ 0,00','Em teste'],['Paulo Silva','Anual','Loja','R$ 149,90','Ativa']]},
 {id:'adminBilling',title:'Cobranças e conciliação',sub:'Acompanhe pagamentos, taxas e eventos.',type:'table',cols:['Cobrança','Assinante','Provedor','Valor','Status'],data:[['#1001','Diego Souza','Asaas','R$ 15,90','Recebida'],['#1002','Ana Lima','Asaas','R$ 15,90','Pendente']]},
 {id:'adminPlans',title:'Planos e promoções',sub:'Preços do portal web e regras comerciais.',type:'table',cols:['Plano','Periodicidade','Valor','Canal','Status'],data:[['Lançamento','Mensal','R$ 15,90','Asaas','Ativo'],['Oficial','Mensal','R$ 19,90','Asaas','Planejado'],['Anual','Anual','R$ 149,90','Asaas','Ativo']]},
 {id:'adminWebhooks',title:'Webhooks e monitoramento',sub:'Eventos, sincronização e integridade.',type:'table',cols:['Evento','Provedor','Recebido em','Tentativas','Status'],data:[['PAYMENT_RECEIVED','Asaas','09:41','1','Processado'],['PAYMENT_CREATED','Asaas','09:40','1','Processado']]},
 {id:'adminConfig',title:'Configurações',sub:'Parâmetros operacionais do Lucra+.',type:'table',cols:['Parâmetro','Valor','Categoria','Status'],data:[['Período experimental','72 horas','Assinatura','Ativo'],['Carência','0 dias','Assinatura','Ativo'],['Marketplace','Desativado','Feature flag','Planejado']]},
 {id:'portal',title:'Minha assinatura',sub:'Gerencie seu plano e histórico de cobranças.',type:'portal'},
 {id:'checkout',title:'Checkout seguro',sub:'Assinatura mensal de lançamento • via Asaas',type:'checkout'},
 {id:'paid',title:'Pagamento confirmado',sub:'Seu acesso ao Lucra+ foi liberado.',type:'paid'},
 {id:'landing',title:'Venda melhor. Lucre mais.',sub:'Precifique com segurança e acompanhe seus resultados.',type:'landing'}
];
function webLayout(s){
 const T=THEMES.light,a=[];const R=(x,y,w,h,c,r=0,stroke=null)=>a.push({k:'rect',x,y,w,h,c,r,stroke});const X=(x,y,v,size=14,c=T.ink,weight=400,w=0)=>a.push({k:'text',x,y,v,size,c,weight,w});const I=(x,y,icon,c=T.muted,size=22)=>a.push({k:'icon',x,y,icon,c,size});const A=(x,y,w,h,label,to,kind='primary')=>a.push({k:'button',x,y,w,h,label,to,kind});const M=(x,y,w,label,value)=>a.push({k:'metric',x,y,w,h:80,label,value});const F=(x,y,w,label,value)=>a.push({k:'field',x,y,w,h:62,label,value});const hit=(x,y,w,h,to)=>a.push({k:'hit',x,y,w,h,to});
 if(s.id.startsWith('admin')){
 R(0,0,248,900,T.hero);X(26,32,'lucra+',33,'#FFFFFF',700);X(26,79,'ADMINISTRAÇÃO',11,T.heroText,600);
 [['adminDash','Visão geral','chart'],['adminUsers','Usuários','user'],['adminSubs','Assinaturas','card'],['adminBilling','Cobranças','card'],['adminPlans','Planos','tag'],['adminWebhooks','Monitoramento','cloud'],['adminConfig','Configurações','settings']].forEach((v,i)=>{let y=132+i*59;if(s.id===v[0])R(14,y,220,48,'#23624F',10);I(27,y+13,v[2],T.heroText);X(62,y+15,v[1],15,'#FFFFFF',500);hit(14,y,220,48,v[0]);});
 R(248,0,1192,72,T.surface);X(280,23,'Lucra+ / Administração',15,T.muted,500);X(1240,23,'Diego • Admin',14,T.ink,600);
 X(282,104,s.title,32,T.ink,700);X(282,151,s.sub,15,T.muted);
 if(s.type==='dashboard'){[['MRR estimado','R$ 7.950'],['Assinantes ativos','500'],['Usuários em teste','124'],['Conversão','28,4%']].forEach((m,i)=>M(282+i*278,194,260,...m));R(282,298,720,352,T.surface,16,T.line);X(304,319,'Receita recorrente mensal',20,T.ink,600);[45,80,120,156,198,238].forEach((h,i)=>{R(340+i*104,597-h,56,h,i===5?T.brand:T.soft,7);X(345+i*104,614,['Ago','Set','Out','Nov','Dez','Jan'][i],13,T.muted);});R(1022,298,380,352,T.surface,16,T.line);X(1042,319,'Assinaturas por status',19,T.ink,600);[['Ativas','500'],['Em teste','124'],['Inadimplentes','18'],['Canceladas','12']].forEach((v,i)=>{X(1042,370+i*55,v[0],15,T.muted);X(1320,370+i*55,v[1],18,T.ink,600);});A(282,681,220,48,'Ver assinaturas','adminSubs');}
 else{R(282,194,1120,60,T.surface,12,T.line);I(302,213,'search');X(334,214,'Pesquisar registros',14,T.muted);A(1180,202,205,44,'Filtrar','adminDash','secondary');R(282,276,1120,420,T.surface,16,T.line);R(282,276,1120,58,T.soft,12);let cw=1080/s.cols.length;s.cols.forEach((c,i)=>X(302+i*cw,296,c,13,T.muted,600));s.data.forEach((r,j)=>{r.forEach((c,i)=>X(302+i*cw,354+j*65,c,14,i===r.length-1?T.brand:T.ink,i===0?600:400,cw-14));R(302,393+j*65,1080,1,T.line);});X(302,662,s.data.length+' registros • dados ilustrativos',13,T.muted);A(282,725,220,48,'Voltar à visão geral','adminDash','secondary');}
 }else{
 R(0,0,1440,76,T.surface);X(82,20,'lucra+',35,T.brand,700);X(1050,28,'Minha conta',15,T.muted,600);A(1180,15,178,46,'Meu plano','portal','secondary');
 if(s.type==='landing'){X(82,151,s.title,58,T.ink,700,650);X(82,305,s.sub,22,T.muted,400,570);A(82,383,250,52,'Começar 3 dias grátis','portal');X(82,451,'Sem cartão • sem cobrança automática',15,T.muted);R(800,145,428,510,T.hero,28);X(832,174,'Preço sugerido',18,T.heroText);X(832,226,'R$ 148,35',48,'#FFFFFF',700);X(832,312,'Custo real R$ 98,90',20,T.heroText);X(832,356,'Contribuição R$ 49,45',20,T.heroText);[80,120,170,210].forEach((h,i)=>R(850+i*78,600-h,45,h,i===3?'#49D9A2':'#23624F',6));[['Precificação','Markup, margem e taxas'],['Gestão de estoque','Custos e movimentações'],['Relatórios','Vendas e resultados']].forEach((m,i)=>{R(82+i*440,700,414,125,T.surface,16,T.line);X(106+i*440,724,m[0],21,T.ink,600);X(106+i*440,764,m[1],15,T.muted);});}
 else {X(82,115,s.title,36,T.ink,700);X(82,166,s.sub,17,T.muted);R(82,220,780,530,T.surface,20,T.line);R(890,220,468,390,T.hero,20);X(922,250,'Plano mensal',20,'#FFFFFF',600);X(922,297,'R$ 15,90',48,'#FFFFFF',700);X(922,375,'Acesso completo • sem anúncios',16,T.heroText);X(922,410,'Plano anual R$ 149,90',16,T.heroText);
 if(s.type==='portal'){X(112,252,'Plano atual',20,T.ink,600);M(112,300,350,'Status','Em teste');M(480,300,350,'Tempo restante','2 dias');A(112,425,350,50,'Contratar pelo Asaas','checkout');X(112,518,'Histórico de cobranças',20,T.ink,600);X(112,567,'Nenhuma cobrança registrada',15,T.muted);}
 else if(s.type==='checkout'){X(112,250,'Dados de contratação',20,T.ink,600);F(112,296,700,'E-mail','diego@exemplo.com');F(112,377,700,'CPF/CNPJ (quando necessário)','Informe seu documento');X(112,466,'Forma de pagamento',14,T.muted);['Pix','Cartão','Boleto'].forEach((v,i)=>A(112+i*232,493,214,48,v,'paid','secondary'));X(112,563,'Protótipo de checkout. Sem cobrança real.',14,T.muted);A(112,625,700,50,'Simular confirmação','paid');}
 else{I(112,257,'check',T.accent,76);X(112,360,'Acesso liberado',32,T.ink,700);X(112,418,'Você pode retornar ao aplicativo.',17,T.muted);A(112,490,350,50,'Voltar ao portal','portal');}}
 }
 return a;
}
// Figma Plugin API runtime. All screens are native frames, texts and shapes.
(async()=>{
 const fonts={400:'Regular',500:'Medium',600:'Semi Bold',700:'Bold'};
 await Promise.all(Object.values(fonts).map(style=>figma.loadFontAsync({family:'Inter',style})));
 const rgb=c=>({r:parseInt(c.slice(1,3),16)/255,g:parseInt(c.slice(3,5),16)/255,b:parseInt(c.slice(5,7),16)/255});
 const page=figma.currentPage.children.length===0?figma.currentPage:figma.createPage();
 page.name='Lucra+ v2.0 — UI Kit';await figma.setCurrentPageAsync(page);
 const vars=figma.variables.createVariableCollection('Lucra+ v2 / Cores');
 const varMap={};for(const [theme,T] of Object.entries(THEMES)){varMap[theme]={};for(const [key,c] of Object.entries(T)){const v=figma.variables.createVariable(theme+'/'+key,vars,'COLOR');v.setValueForMode(vars.defaultModeId,rgb(c));varMap[theme][c]=v;}}
 const styles={};for(const [name,size,weight] of [['Display',36,700],['Título',25,700],['Subtítulo',18,600],['Corpo',14,400],['Legenda',12,500]]){const st=figma.createTextStyle();st.name='Lucra+ v2/'+name;st.fontName={family:'Inter',style:fonts[weight]};st.fontSize=size;styles[name]=st;}
 function fill(c,theme){let p={type:'SOLID',color:rgb(c)};const v=varMap[theme]?.[c];if(v)p=figma.variables.setBoundVariableForPaint(p,'color',v);return [p];}
 function attach(n,p,x,y){p.appendChild(n);n.x=x;n.y=y;return n;}
 function frame(p,name,x,y,w,h,c,theme,r=0,stroke=null){const n=attach(figma.createFrame(),p,x,y);n.name=name;n.resize(w,h);n.fills=c?fill(c,theme):[];n.cornerRadius=r;if(stroke)n.strokes=fill(stroke,theme);n.clipsContent=false;return n;}
 function text(p,name,x,y,v,size,c,weight,theme,w=0){let n=attach(figma.createText(),p,x,y);n.name=name||v;n.fontName={family:'Inter',style:fonts[weight]||'Regular'};n.fontSize=size;n.characters=v;n.fills=fill(c,theme);if(w){n.resize(w,n.height);n.textAutoResize='HEIGHT';}else n.textAutoResize='WIDTH_AND_HEIGHT';return n;}
 function rect(p,name,x,y,w,h,c,theme,r=0,stroke=null){const n=attach(figma.createRectangle(),p,x,y);n.name=name;n.resize(Math.max(0.01,w),Math.max(0.01,h));n.fills=fill(c,theme);n.cornerRadius=r;if(stroke)n.strokes=fill(stroke,theme);return n;}
 function icon(p,x,y,key,c,size){let n=figma.createNodeFromSvg('<svg xmlns="http://www.w3.org/2000/svg" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none"><path d="'+(icons[key]||icons.file)+'" stroke="'+c+'" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>');n.name='Ícone / '+key;attach(n,p,x,y);return n;}
 const ds=frame(page,'00 — Design system',0,0,1600,1800,'#F5F7F6','light',20);
 text(ds,'Marca',40,35,'lucra+',52,'#087F5B',700,'light');text(ds,'Slogan',40,106,'Venda melhor. Lucre mais.',24,'#111827',500,'light');
 let sy=184;for(const [theme,T] of Object.entries(THEMES)){text(ds,'Tema',40,sy,theme==='light'?'Light / cores':'Dark / cores',22,'#111827',700,'light');Object.entries(T).forEach(([key,c],i)=>{let x=40+(i%7)*215,y=sy+44+Math.floor(i/7)*95;rect(ds,key,x,y,195,48,c,theme,8,'#DDE6E1');text(ds,key,x,y+54,key+' · '+c,12,'#111827',500,'light');});sy+=260;}
 text(ds,'Tipografia',40,sy,'Inter — Regular / Medium / Semi Bold / Bold',26,'#111827',700,'light');sy+=60;
 Object.entries(styles).forEach(([k,v],i)=>text(ds,k,40,sy+i*50,k+' · '+v.fontSize+' px',v.fontSize,'#111827',i===0?700:400,'light'));
 const lib=frame(page,'01 — Componentes reutilizáveis',4000,0,1450,3200,'#F5F7F6','light',20);
 text(lib,'Título',24,24,'Componentes · Light / Dark',30,'#111827',700,'light');
 const components=new Map();let count=0;const links=[];const frames=new Map();
 function component(o,theme){const T=THEMES[theme], key=[theme,o.k,o.w,o.h,o.kind||'',o.k==='row'?o.icon:''].join('|');if(components.has(key))return components.get(key);
 const c=figma.createComponent();lib.appendChild(c);c.name=theme+'/'+o.k+'/'+(o.kind||o.icon||o.w);c.resize(o.w,o.h);c.x=24;c.y=90+count*125;count++;c.fills=[];c.clipsContent=false;
 if(o.k==='button'){
 c.fills=fill(o.kind==='secondary'?T.surface:T.brand,theme);c.cornerRadius=13;if(o.kind==='secondary')c.strokes=fill(T.line,theme);
 c.layoutMode='HORIZONTAL';c.primaryAxisAlignItems='CENTER';c.counterAxisAlignItems='CENTER';c.primaryAxisSizingMode='FIXED';c.counterAxisSizingMode='FIXED';c.paddingLeft=10;c.paddingRight=10;
 text(c,'label',0,0,'Continuar',15,o.kind==='secondary'?T.ink:T.on,600,theme);
 }else if(o.k==='field'){
 text(c,'label',0,0,'Campo',12,T.muted,500,theme);rect(c,'Input',0,19,o.w,43,T.surface,theme,10,T.line);text(c,'value',12,31,'Valor',15,T.ink,500,theme,o.w-24);
 }else if(o.k==='metric'){c.fills=fill(T.surface,theme);c.strokes=fill(T.line,theme);c.cornerRadius=14;text(c,'label',14,12,'Indicador',12,T.muted,500,theme,o.w-28);text(c,'value',14,35,'R$ 0,00',23,T.ink,700,theme,o.w-28);}
 else if(o.k==='row'){c.fills=fill(T.surface,theme);c.strokes=fill(T.line,theme);c.cornerRadius=12;rect(c,'Ícone fundo',9,8,36,36,T.soft,theme,10);icon(c,17,16,o.icon,T.accent,20);text(c,'label',55,8,'Título',14,T.ink,600,theme,o.w-89);text(c,'detail',55,28,'Descrição',11,T.muted,400,theme,o.w-89);icon(c,o.w-27,17,'chevron',T.muted,17);}
 components.set(key,c);return c;
 }
 function render(parent,o,theme,scope){
 if(o.k==='rect')rect(parent,'Forma',o.x,o.y,o.w,o.h,o.c,theme,o.r,o.stroke);
 else if(o.k==='text')text(parent,o.v,o.x,o.y,o.v,o.size,o.c,o.weight,theme,o.w);
 else if(o.k==='icon')icon(parent,o.x,o.y,o.icon,o.c,o.size);
 else if(o.k==='hit'){let n=rect(parent,'Link → '+o.to,o.x,o.y,o.w,o.h,'#FFFFFF',theme);n.fills=[{type:'SOLID',color:rgb('#FFFFFF'),opacity:0.001}];links.push({n,to:o.to,scope});}
 else{const c=component(o,theme);let n=c.createInstance();attach(n,parent,o.x,o.y);n.name=o.label||o.k;
 for(const child of n.children){if(child.type==='TEXT'&&['label','value','detail'].includes(child.name)){child.characters=o[child.name]||'';}}
 if(o.to)links.push({n,to:o.to,scope});
 }}
 for(const theme of ['light','dark']){
 const baseY=theme==='light'?1900:1900+Math.ceil(S.length/8)*920+150;
 text(page,'Seção '+theme,0,baseY-70,'Mobile · '+(theme==='light'?'Light':'Dark'),40,'#087F5B',700,'light');
 S.forEach((s,i)=>{const x=(i%8)*430,y=baseY+Math.floor(i/8)*920;let n=frame(page,theme+' / '+s.group+' / '+s.title,x,y,W,H,THEMES[theme].bg,theme,0);n.clipsContent=true;frames.set(theme+':'+s.id,n);layout(s,theme).forEach(o=>render(n,o,theme,theme));});
 }
 const wy=1900+2*(Math.ceil(S.length/8)*920+150);
 text(page,'Web',0,wy-70,'Web · Administração, portal e landing page',40,'#087F5B',700,'light');
 WEB.forEach((s,i)=>{let n=frame(page,'Web / '+s.title,(i%3)*1500,wy+Math.floor(i/3)*960,1440,900,THEMES.light.bg,'light');n.clipsContent=true;frames.set('web:'+s.id,n);webLayout(s).forEach(o=>render(n,o,'light','web'));});
 const warnings=[];let linked=0;
 for(const l of links){let dest=l.to.startsWith('@')?l.to.slice(1):l.scope+':'+l.to;let target=frames.get(dest);if(!target){warnings.push(dest);continue;}try{await l.n.setReactionsAsync([{trigger:{type:'ON_CLICK'},actions:[{type:'NODE',destinationId:target.id,navigation:'NAVIGATE',transition:null,preserveScrollPosition:false}]}]);linked++;}catch(e){warnings.push(dest+': '+e.message);}}
 lib.resize(1450,Math.max(600,230+count*125));
 try{page.flowStartingPoints=[{nodeId:frames.get('light:splash').id,name:'Mobile Light'},{nodeId:frames.get('dark:splash').id,name:'Mobile Dark'},{nodeId:frames.get('web:adminDash').id,name:'Admin Web'},{nodeId:frames.get('web:landing').id,name:'Portal Web'}];}catch(e){warnings.push('Fluxos iniciais: '+e.message);}
 figma.viewport.scrollAndZoomIntoView([frames.get('light:home'),frames.get('light:quick')]);
 figma.closePlugin('Lucra+ v2: '+(S.length*2)+' telas mobile, '+WEB.length+' web, '+count+' componentes, '+linked+' links. '+(warnings.length?'Avisos: '+warnings.length:'Sem avisos.'));
})().catch(e=>figma.closePlugin('Erro: '+e.message));
