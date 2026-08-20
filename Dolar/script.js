fetch('https://economia.awesomeapi.com.br/json/last/BTC-BRL').then(resposta => {
    return resposta.json()
}).then(economia => {
    console.log(economia)
    document.getElementById('valorDolar').innerHTML = "R$ " + economia.BTCBRL.bid;
    
})

fetch('https://economia.awesomeapi.com.br/json/last/BTC-BRL').then(resposta => {
    return resposta.json()
}).then(economia => {
    console.log(economia)
    document.getElementById('maiorValor').innerHTML = "R$ " + economia.BTCBRL.high;
    
})

fetch('https://economia.awesomeapi.com.br/json/last/BTC-BRL').then(resposta => {
    return resposta.json()
}).then(economia => {
    console.log(economia)
    document.getElementById('menorValor').innerHTML = "R$ " + economia.BTCBRL.low;
    
})