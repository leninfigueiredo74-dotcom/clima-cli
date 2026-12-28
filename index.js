const cidade = process.argv.slice(2).join(" ") || "Avaré";
console.log("buscando clima de " + cidade);

const estados = {
    AC: "Acre", AL: "Alagoas", AP: "Amapá", AM: "Amazonas", BA: "Bahia",
     CE: "Ceará", DF: "Distrito Federal", ES: "Espírito Santo", GO: "Goiás",
      MA: "Maranhão", MT: "Mato Grosso", MS: "Mato Grosso do Sul",
       MG: "Minas Gerais", PA: "Pará", PB: "Paraíba", PR: "Paraná",
      PE: "Pernambuco", PI: "Piauí", RJ: "Rio de Janeiro",
     RN: "Rio Grande do Norte", RS: "Rio Grande do Sul", RO: "Rondônia",
    RR: "Roraima", SC: "Santa Catarina", SP: "São Paulo", SE: "Sergipe",
     TO: "Tocantins",
    };

function descreverTempo(codigo){
    if (codigo === 0) return "céu limpo";
     if (codigo <= 3) return "com nuvens";
      if (codigo <= 48) return "neblina";
       if (codigo <= 67) return "garoa ou chuva";
      if (codigo <= 77) return "neve";
     if (codigo <= 82) return "pancadas de chuva";
    if (codigo <= 86) return "pancadas de neve";
     return "tempestade";
    }

async function main() {
    let [nome, estado] = cidade.split(",").map((parte) => parte.trim());

    const palavras = nome.split(" ");
    const ultima = palavras.at(-1).toUpperCase();

    if (!estado && palavras.length > 1 && estados[ultima]) {
        estado = ultima;
        nome = palavras.slice(0, -1). join (" ");
    
    }

    const nomeEstado = estados [estado?. toUpperCase()] || estado;

    const url = "https://geocoding-api.open-meteo.com/v1/search?count=10&language=pt&name=" + encodeURIComponent(nome);
     const resposta = await fetch(url);
      const dados = await resposta.json();
      if (!dados.results) {
        console.log(`cidade "${nome}" não encontrada.`);
      return;
      }
     const local = estado
      ? dados.results.find((r) => r.admin1?.toLowerCase() === nomeEstado.toLowerCase())
       : dados.results[0];
      if (!local) {
        console.log(`Não achei "${nome}" em "${nomeEstado}".`);
      return;
      }
    console.log(`${local.name}, ${local.admin1}, ${local.country}`);

    const urlClima = `https://api.open-meteo.com/v1/forecast?latitude=${local.latitude}&longitude=${local.longitude}&current=temperature_2m,weather_code&daily=precipitation_probability_max&timezone=auto&forecast_days=1`;
     const respostaClima = await fetch(urlClima);
    const clima = await respostaClima.json();

    console.log(`Temperatura agora: ${clima.current.temperature_2m} °C`);
     console.log(`céu: ${descreverTempo(clima.current.weather_code)}`);
    console.log(`Chance de chuva hoje: ${clima.daily.precipitation_probability_max[0]}%`);
}

main().catch((erro) => {
    console.log("Não consegui buscar o clima. Verifique sua internet.");
    console.log(`Detalhe ${erro.message}`);
}); 