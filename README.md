# FamHub — instalação e atualizações

Plugin para Autodesk Revit, com biblioteca de famílias e ferramentas de modelagem, documentação, cotagem e exportação.

## Download

Acesse a [versão mais recente](https://github.com/FamHub-Library/FamHub-Installer/releases/latest) e baixe o instalador na seção **Assets**.

Para a versão **1.1.1**, o arquivo é **FamHub_v1.1.1_Revit2024.zip**. Os arquivos automáticos **Source code (zip)** e **Source code (tar.gz)** não são instaladores.

Confira as novidades na [Release 1.1.1](https://github.com/FamHub-Library/FamHub-Installer/releases/tag/v1.1.1).

## Compatibilidade

- Windows com Autodesk Revit **2024** instalado.
- O pleno funcionamento no **Revit 2025 ou posterior não é garantido**, pois essas versões ainda não foram validadas. O pacote e o instalador atuais são destinados ao Revit 2024.

## Como instalar

1. Feche todas as janelas do Revit.
2. Baixe o ZIP da Release.
3. Extraia **todo o conteúdo** para uma pasta do computador.
4. Abra a pasta extraída e execute **Instalar-FamHub.cmd**. Não execute o arquivo de dentro do ZIP.
5. Aguarde a mensagem de instalação concluída.
6. Abra o Revit 2024 e acesse a aba **FamHub**.

A instalação é feita para o usuário atual e não exige execução como administrador. O instalador registra o plugin no Revit; não é necessário copiar arquivos manualmente para `C:\FamHub`.

As configurações, o cache e os favoritos existentes são preservados.

Se o instalador informar que existe outro registro do FamHub, anote o caminho exibido e resolva a duplicidade antes de tentar novamente.

## Configuração da biblioteca

No FamHub, abra **Config.**, escolha a pasta local do cache e informe o token GitHub com acesso ao repositório privado da biblioteca. Salve as configurações.

O acesso à biblioteca privada depende das permissões da sua conta. Não publique seu token em arquivos, comentários ou capturas de tela.

## Atualizações

A partir da versão **1.1.0**, o FamHub consulta novas versões em segundo plano ao abrir o Revit. Quando houver uma atualização compatível, o aviso aparece com um projeto aberto.

Você pode:

- Abrir a página de download.
- Adiar o aviso para a próxima abertura do Revit.
- Ignorar aquela versão.
- Consultar atualizações manualmente nas configurações.

A instalação da atualização continua sendo manual: baixe o novo pacote, feche o Revit, extraia o ZIP e execute **Instalar-FamHub.cmd**. O plugin não substitui arquivos enquanto o Revit está em uso.

**Quem está na versão 1.0.0 precisa instalar a 1.1.0 manualmente uma vez para receber os próximos avisos.**

## Solução de problemas

### Erro ao carregar o FamHub no Revit (instalações da versão 1.1.0)

Se você instalou a versão **1.1.0** a partir do ZIP baixado e o Revit mostra um erro ao carregar o `FamHub.dll` (por exemplo, `FileLoadException` com o código `0x80131515`), o Windows bloqueou os arquivos do plugin por terem vindo da internet.

Para corrigir:

1. Feche todas as janelas do Revit.
2. Abra o **PowerShell** (no menu Iniciar, digite "PowerShell").
3. Cole o comando abaixo e pressione Enter:

   ```powershell
   Get-ChildItem "$env:LOCALAPPDATA\FamHub" -Recurse -File | Unblock-File
   ```

4. Abra o Revit 2024 novamente.

Outra opção é instalar a [versão 1.1.1](https://github.com/FamHub-Library/FamHub-Installer/releases/tag/v1.1.1), cujo instalador já desbloqueia os arquivos automaticamente. Como o plugin com esse erro não chega a abrir, o aviso de atualização não aparece: a instalação precisa ser feita manualmente.

## Sobre os repositórios

- **FamHub-Installer:** instaladores, Releases e instruções para usuários.
- [**FamHub-Source**](https://github.com/FamHub-Library/FamHub-Source): código-fonte privado, acessível aos colaboradores autorizados.

## Estado de validação

O FamHub foi testado no Revit 2024 em ambiente controlado. Esses testes não abrangem todos os cenários de uso, e nem todos os bugs foram resolvidos. Algumas ferramentas estão em modo experimental e poderão receber correções e melhorias nas próximas atualizações.
