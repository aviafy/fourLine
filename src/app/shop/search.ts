import { shopCategories, type ShopCategory, type ShopProduct } from "@/data/shop";

function normalize(text: string) {
  return text.toLocaleLowerCase("ka")
    .replace(/[\p{Dash_Punctuation}−]+/gu, "")
    .replace(/\bwi\s+fi\b/gu, "wifi")
    .replace(/\btp\s+link\b/gu, "tplink");
}

function searchTerm(word: string) {
  if (word === "camera" || word === "cctv") return "კამერა";
  if (word === "ვაიფაი") return "wifi";
  return word;
}

export function searchProducts(products: ShopProduct[], category: ShopCategory | "all", query: string) {
  const terms = normalize(query).split(/\s+/u).filter(Boolean).map(searchTerm);
  const matches = products.filter((product) => category === "all" || category === product.category);
  if (!terms.length) return matches;

  const results = matches.map((product) => {
    const model = normalize(product.model).replace(/\s+/gu, "");
    const name = normalize(product.name);
    const specs = normalize(product.specs.join(" "));
    const other = normalize(`${product.description} ${shopCategories[product.category].label}`);
    let score = 0;
    for (const term of terms) {
      if (model.includes(term)) score += 4;
      else if (name.includes(term)) score += 3;
      else if (specs.includes(term)) score += 2;
      else if (other.includes(term)) score += 1;
      else return null;
    }
    return { product, score };
  });
  return results.filter((result) => result !== null)
    .sort((a, b) => b.score - a.score)
    .map(({ product }) => product);
}
