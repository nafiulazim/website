#!/usr/bin/env python3
"""SEO basics: writes sitemap.xml + robots.txt and (re)inserts JSON-LD structured data
on the homepage and every dashboard. Safe to run repeatedly. Run after adding a dashboard."""
import re,os,glob,json,html,datetime
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));SITE='https://nafiulazim.com'
PERSON={"@type":"Person","name":"Nafiul Azim","url":SITE+"/","jobTitle":"International development professional","sameAs":["https://www.linkedin.com/in/nafiulazimsiam/"]}
def meta(s,k):
    m=re.search(r'<meta (?:name|property)="%s" content="([^"]*)"'%re.escape(k),s);return html.unescape(m.group(1)) if m else ''
def put(path,data):
    s=open(path,encoding='utf-8').read()
    s=re.sub(r'\n?<script type="application/ld\+json" id="seo-ld">.*?</script>','',s,flags=re.S)
    tag='<script type="application/ld+json" id="seo-ld">'+json.dumps(data,ensure_ascii=False)+'</script>'
    s=s.replace('</head>',tag+'\n</head>',1);open(path,'w',encoding='utf-8').write(s)
urls=[(SITE+'/',datetime.date.today().isoformat(),'1.0')]
issues=sorted(glob.glob(f'{ROOT}/devdataweekly/issues/*/index.html'))
for p in issues:
    slug=p.split('/')[-2];url=f'{SITE}/devdataweekly/issues/{slug}/';s=open(p,encoding='utf-8').read()
    h1=html.unescape(re.sub(r'<[^>]+>','',re.search(r'<h1[^>]*>(.*?)</h1>',s,re.S).group(1))).strip()
    srcs=sorted(set(html.unescape(x).split(';')[0].split('(')[0].strip() for x in re.findall(r'data-src="([^"$]*)"',s)))[:12]
    d=slug[:10]
    img=meta(s,'og:image')
    data={"@context":"https://schema.org","@graph":[
      {"@type":"Article","headline":h1[:110],"description":meta(s,'description'),"datePublished":d,"dateModified":d,
       "author":PERSON,"publisher":PERSON,"image":img,"url":url,"mainEntityOfPage":url,
       "isPartOf":{"@type":"CreativeWorkSeries","name":"Dev Data Weekly","url":SITE+"/#dashboards"},
       "citation":srcs,"inLanguage":"en"},
      {"@type":"Dataset","name":h1[:110],"description":meta(s,'description') or h1,"url":url,"creator":PERSON,
       "license":"https://creativecommons.org/licenses/by/4.0/","isAccessibleForFree":True,"datePublished":d,
       "distribution":[{"@type":"DataDownload","encodingFormat":"text/csv","contentUrl":url+"data.csv"}] if os.path.exists(os.path.dirname(p)+'/data.csv') else []}]}
    put(p,data);urls.append((url,d,'0.8'))
put(f'{ROOT}/index.html',{"@context":"https://schema.org","@graph":[
  {"@type":"WebSite","name":"Nafiul Azim · Data Stories","url":SITE+"/","author":PERSON,"inLanguage":"en"},PERSON]})
open(f'{ROOT}/sitemap.xml','w').write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+
  ''.join(f'<url><loc>{u}</loc><lastmod>{m}</lastmod><priority>{p}</priority></url>\n' for u,m,p in urls)+'</urlset>\n')
open(f'{ROOT}/robots.txt','w').write(f'User-agent: *\nAllow: /\nDisallow: /subscribed/\n\nSitemap: {SITE}/sitemap.xml\n')
print('sitemap urls:',len(urls))
