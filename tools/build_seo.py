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
urls=[(SITE+'/',datetime.date.today().isoformat(),'1.0'),(SITE+'/dashboards/',datetime.date.today().isoformat(),'0.9')]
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

# --- Trust line data for the homepage: organisations most cited across all dashboards ---
ORGS=[("UNICEF",r"UNICEF"),("WHO",r"\bWHO\b|World Health Organization"),("OCHA",r"OCHA"),("UNAIDS",r"UNAIDS"),
 ("the World Bank",r"World Bank"),("OECD",r"OECD"),("UNHCR",r"UNHCR"),("UNEP",r"UNEP"),("UNODC",r"UNODC"),("UN Women",r"UN Women"),
 ("IOM",r"\bIOM\b"),("WFP",r"\bWFP\b|World Food Programme"),("FAO",r"\bFAO\b"),("UNFPA",r"UNFPA"),("the Global Fund",r"Global Fund"),
 ("Climate Policy Initiative",r"Climate Policy Initiative"),("UNFCCC",r"UNFCCC"),("UN DESA",r"UN DESA|Population Division")]
cnt={}
for p in issues:
    s=open(p,encoding='utf-8').read();srcs=' '.join(re.findall(r'data-src="([^"]*)"',s))
    for name,rx in ORGS:
        if re.search(rx,srcs): cnt[name]=cnt.get(name,0)+1
order=[n for n,_ in ORGS]
top=[k for k,_ in sorted(cnt.items(),key=lambda x:(-x[1],order.index(x[0])))][:6]
open(f'{ROOT}/assets/site-stats.js','w').write('window.DDW_SOURCES='+json.dumps(top)+';\nwindow.DDW_ORG_COUNT='+str(len(cnt))+';\n')
print('organisations:',len(cnt))
imgs={}
for p in issues:
    slug=p.split('/')[-2];h=open(p,encoding='utf-8').read();m=re.search(r'property="og:image" content="([^"]+)"',h)
    if m: imgs[f'/devdataweekly/issues/{slug}/']=m.group(1).replace(SITE,'')
open(f'{ROOT}/assets/site-stats.js','a').write('window.DDW_IMG='+json.dumps(imgs)+';\n')
print('top sources:',top)
