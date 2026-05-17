const newsContainer = document.getElementById("news-container");
const categoryTitle = document.getElementById("category-title");

async function getNews(category){

  categoryTitle.innerText = `Berita ${category}`;

  let url = "";

  switch(category){

    case "nasional":
      url = "https://berita-indo-api-next.vercel.app/api/cnn-news/nasional";
      break;

    case "internasional":
      url = "https://berita-indo-api-next.vercel.app/api/cnn-news/internasional";
      break;

    case "ekonomi":
      url = "https://berita-indo-api-next.vercel.app/api/cnn-news/ekonomi";
      break;

    case "olahraga":
      url = "https://berita-indo-api-next.vercel.app/api/cnn-news/olahraga";
      break;

    case "teknologi":
      url = "https://berita-indo-api-next.vercel.app/api/cnn-news/teknologi";
      break;

    default:
      url = "https://berita-indo-api-next.vercel.app/api/cnn-news";
  }

  try{

    const response = await fetch(url);
    const data = await response.json();

    newsContainer.innerHTML = "";

    data.data.forEach(news => {

      newsContainer.innerHTML += `
      
        <div class="news-card">

          <img src="${news.image.small}" alt="news">

          <div class="news-content">

            <h3>${news.title}</h3>

            <p>${news.contentSnippet}</p>

            <a href="${news.link}" target="_blank">
              Baca Selengkapnya
            </a>

          </div>

        </div>

      `;
    });

  }catch(error){

    newsContainer.innerHTML = `
      <p>Gagal memuat berita...</p>
    `;

    console.log(error);

  }

}

getNews('terbaru');