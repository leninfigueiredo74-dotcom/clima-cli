const cidade = process.argv.slice(2).join(" ") || "Avaré";
console.log("buscando clima de " + cidade);

function descreverTempo(codigo){
    if (codigo === 0) return "céu limpo";
     if (codigo <= 3) return "com núvens";
      if (codigo <= 48) return "neblina";
       if (codigo <= 67) return "garoa ou chuva";
      if (codigo <= 77) return "neve";
     if (codigo <= 82) return "pancadas de chuva"
    if (codigo <= 86) return "pancadas de neve";
     return "tempestade";
    }

async function main() {
    const url = "https://geocoding-api.open-meteo.com/v1/search?count=1&language=pt&name=" + encodeURIComponent(cidade);
     const resposta = await fetch(url); 
      const dados = await resposta.json();
      if (!dados.results) {
        console.log(`cidade "${cidade}" não encontrada.`);
      return;
      }
     const local = dados.results[0];
    console.log(local.name, local.latitude, local.longitude);

    const urlClima = `https://api.open-meteo.com/v1/forecast?latitude=${local.latitude}&longitude=${local.longitude}&current=temperature_2m,weather_code&daily=precipitation_probability_max&timezone=auto&forecast_days=1`;
     const respostaClima = await fetch (urlClima);
    const clima = await respostaClima.json();

    console.log(`Temperatura agora: ${clima.current.temperature_2m} °C`);
     console.log(`céu: ${descreverTempo(clima.current.weather_code)}`);
    console.log(`Chance de chuva hoje: ${clima.daily.precipitation_probability_max[0]}%`);
}

main(); 
    