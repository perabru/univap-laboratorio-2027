# Laboratório 2027

Portal de apoio às aulas do **Prof. Bruno Michel Pera**, com azul, branco e vermelho inspirados na identidade da UNIVAP.

**Site:** https://perabru.github.io/univap-laboratorio-2027/

Reúne links oficiais para Cisco Packet Tracer, MySQL Workbench, XAMPP, MongoDB Compass, Android Studio, wiRedPanda, Arduino IDE e GNU Octave. Oferece seis planos de ensino de 2027 em PDF, um [exemplo de amostragem para o Octave](docs/exemplos/amostragem.m) e o OneClick para preparar o ambiente Arduino, ESP32 e Raspberry Pi Pico no Windows.

Os links dos programas abrem as páginas oficiais, onde o aluno escolhe a versão estável atual e o sistema operacional. O MongoDB Compass deve ser aberto pelo menos uma vez pelo usuário que utilizará o programa para inicializar seu cache.

O campo de busca aceita nomes de disciplinas, siglas e programas. A tecla `/` abre a busca e `Esc` limpa o campo. Os filtros por curso se aplicam aos planos. Os downloads também funcionam sem JavaScript.

## Planos de ensino

- [Processamento de Sinais](docs/planos/Plano_de_Ensino_Processamento_de_Sinais_UNIVAP_2027.pdf)
- [CLD I](docs/planos/Plano_de_Ensino_CLD_I_UNIVAP_2027.pdf)
- [CLD II](docs/planos/Plano_de_Ensino_CLD_II_UNIVAP_2027.pdf)
- [Redes](docs/planos/Plano_de_Ensino_Redes_UNIVAP_2027.pdf)
- [Banco de Dados](docs/planos/Plano_de_Ensino_Banco_de_Dados_UNIVAP_2027.pdf)
- [Programação para Dispositivos Móveis](docs/planos/Plano_de_Ensino_PDM_UNIVAP_2027.pdf)

## Instalador Windows

O executável é compilado pelo GitHub Actions e fica disponível no site e em [Releases](https://github.com/perabru/univap-laboratorio-2027/releases/latest). Leia as instruções e os limites de validação em [installer/README.md](installer/README.md).

O projeto original é https://github.com/perabru/OneClickInstallerEspRasp. Esta versão oferece interface gráfica, seleção de componentes, progresso e registro das etapas. O instalador é específico para Arduino, ESP32, Pico e suas bibliotecas/drivers; os demais programas do portal têm seus próprios instaladores oficiais.

## Publicação

O conteúdo estático está em `docs/`. Cada alteração em `main` compila e testa o instalador em Windows, verifica os PDFs, publica os arquivos no GitHub Pages e cria uma versão para download. O Pages deve usar **GitHub Actions** como origem.

Não há formulário de cadastro, coleta de dados ou dependência de um servidor de aplicação. Este é um material didático do professor. Os nomes dos programas e da instituição pertencem aos respectivos titulares.


## Atualização do catálogo

Para incluir um plano, adicione o PDF em `docs/planos/`, registre nome, tamanho em bytes e SHA-256 em `docs/planos/manifest.json` e insira o link de acesso em `docs/index.html`. A publicação confere os PDFs, seus registros e os links.

O logotipo dos Colégios Univap foi extraído do plano da disciplina. A fonte [Manrope](docs/assets/OFL-Manrope.txt) é servida localmente sob a licença SIL OFL 1.1.
