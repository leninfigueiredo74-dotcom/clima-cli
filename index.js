const cidade = process.argv.slice(2).join(" ") || "Avaré";
console.log("buscando clima de " + cidade);

async function main() {
    const url = "https://geocoding-api.open-meteo.com/v1/search?count=1&language=pt&name=" + encodeURIComponent(cidade);
     const resposta = await fetch(url); 
      const dados = await resposta.json();
     const local = dados.results[0];
    console.log(local.name, local.latitude, local.longitude);
}

main();