// Pós-build (docs/architecture.md §8): grava o HTML pré-renderizado em
// dist/index.html, pré-carrega a fonte do nome da Hero e remove do
// pacote publicado um arquivo de origem que o site não usa.
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const dist = path.resolve('dist')
const ssr = path.resolve('dist-ssr')
const indexPath = path.join(dist, 'index.html')

const { render } = await import(pathToFileURL(path.join(ssr, 'entry-server.js')).href)
let html = fs.readFileSync(indexPath, 'utf8')

const ROOT = '<div id="root"></div>'
if (!html.includes(ROOT)) throw new Error('prerender: <div id="root"></div> não encontrado')
html = html.replace(ROOT, `<div id="root">${render()}</div>`)

// A fonte do "CALZONI" (Newsreader, latin, romano) é a do maior elemento da
// primeira tela. Sem preload ela só é descoberta depois do CSS.
const font = fs
  .readdirSync(path.join(dist, 'assets'))
  .find((file) => /^newsreader-latin-standard-normal-.*\.woff2$/.test(file))
if (!font) throw new Error('prerender: fonte do título não encontrada')
html = html.replace(
  '</title>',
  `</title>\n    <link rel="preload" href="/assets/${font}" as="font" type="font/woff2" crossorigin />`,
)

fs.writeFileSync(indexPath, html)

// A assinatura em PNG (2 MB) é o arquivo-fonte de onde o SVG embutido em
// About.tsx foi vetorizado; o site não a referencia. Fica no repositório
// (public/assets é intocável), mas não vai para o pacote publicado.
fs.rmSync(path.join(dist, 'assets/images/lucas-calzoni-signature.png'), { force: true })

// Substituída por `public/media/og-image.jpg`. O original fica no
// repositório; só deixa de ser publicado.
fs.rmSync(path.join(dist, 'assets/og-image.png'), { force: true })
fs.rmSync(ssr, { recursive: true, force: true })

console.log(`prerender: ok (${Math.round(html.length / 1024)} KB de HTML, fonte ${font})`)
