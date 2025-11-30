import * as cheerio from "cheerio";
async function getArticle(url: string) {
    try {
        const res = await fetch(url, {
            headers: { 'User-Agent': 'Mozilla/5.0 (compatible; NYT-Scraper/1.0)' },
            cache: 'no-store',
        });
        if (!res.ok) return null;

        const data = await res.text();
        const $ = cheerio.load(data);
        
        return {title: $('h1.css-88wicj.e1h9rw200').text(), summary: $('section.meteredContent.css-ar1ez3').text(), image: $('picture.css-hdqqnp').find('img').attr('src') || '', url};
    } catch (error) {
        console.error(error);
        return null;
    }
}

getArticle("https://www.nytimes.com/2025/09/17/business/economy/fed-rate-cut-powell.html").then(console.log)