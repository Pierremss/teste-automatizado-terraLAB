const { Builder, By, until } = require('selenium-webdriver');

const URL_SIG = 'https://www.terraplanner.org';

const CAMPO_BUSCA = By.css('[data-testid="input-field-search"]');
const BOTAO_BUSCAR = By.css('[data-testid="button-search-input-field-search"]');
const BOTAO_LIMPAR = By.css('[data-testid="button-remove-input-field-search"]');

async function novoDriver() {
  return await new Builder().forBrowser('chrome').build();
}

// Busca com endereço válido
async function testeEnderecoValido() {
  let driver = await novoDriver();
  console.log('\nCT01 Busca com endereço válido');
  try {
    await driver.get(URL_SIG);
    await driver.wait(until.elementLocated(CAMPO_BUSCA), 10000);
    const campoBusca = await driver.findElement(CAMPO_BUSCA);
    await campoBusca.sendKeys('Praça Tiradentes, MG');
    await driver.findElement(BOTAO_BUSCAR).click();
    await driver.wait(until.elementLocated(BOTAO_LIMPAR), 8000);
    console.log('SUCESSO: busca processada com sucesso, botão de limpar exibido.');
  } catch (erro) {
    console.log('FALHOU:', erro.message);
  } finally {
    await driver.sleep(1500);
    await driver.quit();
  }
}

// Busca com endereço inexistente
async function testeEnderecoInexistente() {
  let driver = await novoDriver();
  console.log('\nCT02 Busca com endereço inexistente');
  try {
    await driver.get(URL_SIG);
    await driver.wait(until.elementLocated(CAMPO_BUSCA), 10000);
    const campoBusca = await driver.findElement(CAMPO_BUSCA);
    await campoBusca.sendKeys('Rua tal, 1234, teste');
    await driver.findElement(BOTAO_BUSCAR).click();
    await driver.sleep(3000);
    const botoesLimpar = await driver.findElements(BOTAO_LIMPAR);
    if (botoesLimpar.length === 0) {
      console.log('SUCESSO (comportamento atual confirmado): nenhuma indicação de busca processada.');
    } else {
      console.log('Resultado inesperado: o botão de limpar apareceu.');
    }
  } catch (erro) {
    console.log('FALHOU:', erro.message);
  } finally {
    await driver.sleep(1500);
    await driver.quit();
  }
}

// Busca com campo vazio
async function testeCampoVazio() {
  let driver = await novoDriver();
  console.log('\nCT03 Busca com campo vazio');
  try {
    await driver.get(URL_SIG);
    await driver.wait(until.elementLocated(BOTAO_BUSCAR), 10000);
    await driver.findElement(BOTAO_BUSCAR).click();
    await driver.sleep(2000);
    console.log('SUCESSO: clique processado sem travar o sistema.');
  } catch (erro) {
    console.log('FALHOU:', erro.message);
  } finally {
    await driver.sleep(1500);
    await driver.quit();
  }
}

// Autocomplete durante digitação
async function testeAutocomplete() {
  let driver = await novoDriver();
  console.log('\nCT04 Autocomplete durante digitação');
  try {
    await driver.get(URL_SIG);
    await driver.wait(until.elementLocated(CAMPO_BUSCA), 10000);
    const campoBusca = await driver.findElement(CAMPO_BUSCA);
    await campoBusca.sendKeys('Rua Arthur Vitorino Coelho');
    await driver.sleep(2500);
    const sugestoes = await driver.findElements(By.css('[data-testid*="search-result"]'));
    if (sugestoes.length > 0) {
      console.log(`SUCESSO: ${sugestoes.length} sugestão(ões) de autocomplete exibida(s).`);
    } else {
      console.log('Nenhuma sugestão encontrada com o seletor atual.');
    }
  } catch (erro) {
    console.log('FALHOU:', erro.message);
  } finally {
    await driver.sleep(1500);
    await driver.quit();
  }
}

async function executarTodos() {
  await testeEnderecoValido();
  await testeEnderecoInexistente();
  await testeCampoVazio();
  await testeAutocomplete();
  console.log('\nFim do Teste');
}

executarTodos();