import { PieChart,Pie,Cell,Tooltip,ResponsiveContainer,BarChart,Bar,XAxis,YAxis,CartesianGrid,RadarChart,Radar,PolarGrid,PolarAngleAxis,PolarRadiusAxis,Legend } from 'recharts'

const P={bg:'#0B0F1A',surface:'#111827',card:'#161D2E',border:'#1F2B42',accent:'#38BDF8',gold:'#F59E0B',green:'#34D399',red:'#F87171',neutral:'#94A3B8',text:'#E2E8F0',muted:'#64748B',sub:'#B0C0D8'}
const SENT_COLORS={Positive:'#34D399',Neutral:'#94A3B8',Negative:'#F87171'}
const CAT_COLORS=['#38BDF8','#F59E0B','#F87171','#34D399','#A78BFA','#FB923C','#22D3EE','#FCD34D']
const PRIORITY_META={Critical:{color:'#F87171',bg:'#F8717120'},High:{color:'#F59E0B',bg:'#F59E0B20'},Medium:{color:'#38BDF8',bg:'#38BDF820'},Low:{color:'#34D399',bg:'#34D39920'}}
const TT={background:'#111827',border:'1px solid #1F2B42',borderRadius:8,fontSize:12,color:'#E2E8F0',fontFamily:"'DM Sans',sans-serif"}

const MODEL_COMPARISONS=[
  {
    agent:'😊 Sentiment Analysis',usedShort:'RoBERTa (Twitter)',usedColor:'#34D399',size:'500MB',accuracy:92,speed:88,
    alternatives:[
      {name:'VADER',accuracy:71,speed:99,free:true,note:'Rule-based, no deep learning'},
      {name:'TextBlob',accuracy:68,speed:99,free:true,note:'Simple polarity scoring'},
      {name:'distilbert-sentiment',accuracy:83,speed:92,free:true,note:'Faster but less accurate'},
    ],
    radarKeys:['RoBERTa','VADER','DistilBERT'],radarColors:['#34D399','#F59E0B','#38BDF8'],
    radarMetrics:[
      {metric:'Accuracy',RoBERTa:92,VADER:71,DistilBERT:83},
      {metric:'Speed',RoBERTa:88,VADER:99,DistilBERT:95},
      {metric:'Nuance',RoBERTa:90,VADER:55,DistilBERT:80},
      {metric:'ShortText',RoBERTa:95,VADER:70,DistilBERT:85},
      {metric:'Free',RoBERTa:100,VADER:100,DistilBERT:100},
    ],
  },
  {
    agent:'📝 Summarization',usedShort:'BART-large-CNN',usedColor:'#A78BFA',size:'1.6GB',accuracy:88,speed:60,
    alternatives:[
      {name:'T5-small',accuracy:74,speed:85,free:true,note:'Smaller, faster, less quality'},
      {name:'distilbart-cnn-12-6',accuracy:82,speed:75,free:true,note:'Lighter BART variant'},
      {name:'Pegasus',accuracy:86,speed:58,free:true,note:'Google model, similar quality'},
    ],
    radarKeys:['BART','T5','Pegasus'],radarColors:['#A78BFA','#F59E0B','#38BDF8'],
    radarMetrics:[
      {metric:'Quality',BART:88,T5:74,Pegasus:86},
      {metric:'Speed',BART:60,T5:85,Pegasus:58},
      {metric:'Coherence',BART:90,T5:72,Pegasus:85},
      {metric:'LongText',BART:85,T5:68,Pegasus:88},
      {metric:'Free',BART:100,T5:100,Pegasus:100},
    ],
  },
  {
    agent:'🗂️ Categorization',usedShort:'BART-large-MNLI',usedColor:'#F87171',size:'1.6GB',accuracy:85,speed:55,
    alternatives:[
      {name:'nli-MiniLM',accuracy:79,speed:80,free:true,note:'Smaller zero-shot model'},
      {name:'SVM Classifier',accuracy:72,speed:98,free:true,note:'Needs labelled training data'},
      {name:'deberta-v3-mnli',accuracy:89,speed:50,free:true,note:'Slightly better, heavier'},
    ],
    radarKeys:['BART','MiniLM','DeBERTa'],radarColors:['#F87171','#F59E0B','#38BDF8'],
    radarMetrics:[
      {metric:'Accuracy',BART:85,MiniLM:79,DeBERTa:89},
      {metric:'Speed',BART:55,MiniLM:80,DeBERTa:50},
      {metric:'ZeroShot',BART:90,MiniLM:82,DeBERTa:92},
      {metric:'NoTraining',BART:100,MiniLM:100,DeBERTa:100},
      {metric:'Free',BART:100,MiniLM:100,DeBERTa:100},
    ],
  },
  {
    agent:'💡 Recommendations',usedShort:'Flan-T5-base',usedColor:'#F59E0B',size:'250MB',accuracy:74,speed:80,
    alternatives:[
      {name:'flan-t5-large',accuracy:82,speed:65,free:true,note:'Better quality, needs more RAM'},
      {name:'Mistral-7B',accuracy:88,speed:45,free:true,note:'Open source, needs GPU'},
      {name:'Rule-based only',accuracy:60,speed:100,free:true,note:'Fast but not intelligent'},
    ],
    radarKeys:['FlanT5','FlanLarge','Mistral'],radarColors:['#F59E0B','#A78BFA','#38BDF8'],
    radarMetrics:[
      {metric:'Quality',FlanT5:74,FlanLarge:82,Mistral:88},
      {metric:'Speed',FlanT5:80,FlanLarge:65,Mistral:45},
      {metric:'RAMFriendly',FlanT5:90,FlanLarge:70,Mistral:40},
      {metric:'Instruction',FlanT5:78,FlanLarge:85,Mistral:92},
      {metric:'Free',FlanT5:100,FlanLarge:100,Mistral:100},
    ],
  },
  {
    agent:'🔑 Keyword Extraction',usedShort:'KeyBERT + YAKE',usedColor:'#38BDF8',size:'90MB',accuracy:84,speed:90,
    alternatives:[
      {name:'RAKE',accuracy:68,speed:99,free:true,note:'Simple, no ML, very fast'},
      {name:'TF-IDF',accuracy:65,speed:99,free:true,note:'Classic statistical method'},
      {name:'YAKE only',accuracy:72,speed:98,free:true,note:'Statistical, no BERT needed'},
    ],
    radarKeys:['KeyBERT','RAKE','TFIDF'],radarColors:['#38BDF8','#F59E0B','#34D399'],
    radarMetrics:[
      {metric:'Accuracy',KeyBERT:84,RAKE:68,TFIDF:65},
      {metric:'Speed',KeyBERT:90,RAKE:99,TFIDF:99},
      {metric:'Semantic',KeyBERT:92,RAKE:45,TFIDF:40},
      {metric:'Phrases',KeyBERT:88,RAKE:75,TFIDF:60},
      {metric:'Free',KeyBERT:100,RAKE:100,TFIDF:100},
    ],
  },
]

function Card({children,style={}}){return <div style={{background:P.card,border:`1px solid ${P.border}`,borderRadius:14,padding:24,animation:'fadeUp 0.4s ease both',...style}}>{children}</div>}
function SectionTitle({num,title,sub}){return(<div style={{marginBottom:20}}><div style={{display:'flex',alignItems:'center',gap:10}}><span style={{background:`${P.accent}20`,border:`1px solid ${P.accent}40`,borderRadius:6,padding:'2px 8px',fontFamily:"'DM Mono',monospace",fontSize:11,color:P.accent,letterSpacing:'0.06em'}}>{num}</span><h2 style={{fontFamily:"'Playfair Display',serif",fontSize:17,fontWeight:700,color:P.text,margin:0}}>{title}</h2></div>{sub&&<p style={{margin:'5px 0 0 46px',fontSize:12,color:P.muted}}>{sub}</p>}</div>)}
function Tag({label,color,bg}){return <span style={{background:bg||`${color}18`,color,border:`1px solid ${color}40`,borderRadius:5,padding:'2px 9px',fontSize:11,fontFamily:"'DM Mono',monospace",fontWeight:500,whiteSpace:'nowrap',letterSpacing:'0.03em'}}>{label}</span>}
function AccuracyBar({value,color}){return(<div style={{display:'flex',alignItems:'center',gap:6}}><div style={{width:55,height:5,background:P.border,borderRadius:3,overflow:'hidden'}}><div style={{width:`${value}%`,height:'100%',background:color,borderRadius:3}}/></div><span style={{fontSize:11,color,fontFamily:"'DM Mono',monospace"}}>{value}%</span></div>)}

function ModelComparisonSection(){
  return(
    <Card style={{marginBottom:20}}>
      <SectionTitle num="06" title="Model Comparison & Selection Rationale" sub="Why each model was chosen — accuracy, speed and alternatives compared side by side"/>
      <div style={{display:'flex',flexDirection:'column',gap:24}}>
        {MODEL_COMPARISONS.map((m,idx)=>(
          <div key={idx} style={{background:'#0D1525',border:`1px solid ${m.usedColor}30`,borderLeft:`3px solid ${m.usedColor}`,borderRadius:12,padding:'18px 20px'}}>

            {/* Header */}
            <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start',flexWrap:'wrap',gap:12,marginBottom:18}}>
              <div>
                <div style={{fontFamily:"'Playfair Display',serif",fontSize:15,fontWeight:700,color:P.text,marginBottom:8}}>{m.agent}</div>
                <div style={{display:'flex',gap:8,flexWrap:'wrap',alignItems:'center'}}>
                  <span style={{background:`${m.usedColor}20`,color:m.usedColor,border:`1px solid ${m.usedColor}50`,borderRadius:5,padding:'3px 10px',fontSize:11,fontFamily:"'DM Mono',monospace",fontWeight:700}}>★ {m.usedShort}</span>
                  <Tag label={m.size} color={P.neutral}/>
                  <Tag label="FREE ✓" color={P.green}/>
                </div>
              </div>
              <div style={{display:'flex',gap:10}}>
                {[{label:'ACCURACY',value:m.accuracy,color:m.usedColor},{label:'SPEED',value:m.speed,color:P.green}].map(b=>(
                  <div key={b.label} style={{textAlign:'center',background:`${b.color}12`,border:`1px solid ${b.color}35`,borderRadius:10,padding:'8px 16px'}}>
                    <div style={{fontSize:9,color:P.muted,fontFamily:"'DM Mono',monospace",letterSpacing:'0.08em',marginBottom:2}}>{b.label}</div>
                    <div style={{fontSize:24,fontWeight:900,color:b.color,fontFamily:"'Playfair Display',serif",lineHeight:1}}>{b.value}%</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Table + Radar */}
            <div style={{display:'flex',gap:20,flexWrap:'wrap',marginBottom:16}}>
              <div style={{flex:1,minWidth:280,overflowX:'auto'}}>
                <div style={{fontSize:10,color:P.muted,fontFamily:"'DM Mono',monospace",letterSpacing:'0.07em',marginBottom:8}}>ALTERNATIVES COMPARISON</div>
                <table style={{width:'100%',borderCollapse:'collapse'}}>
                  <thead>
                    <tr style={{borderBottom:`1px solid ${P.border}`}}>
                      {['Model','Accuracy','Speed','Free','Note'].map(h=>(
                        <th key={h} style={{textAlign:'left',padding:'0 10px 8px 0',fontSize:10,color:P.muted,fontFamily:"'DM Mono',monospace",letterSpacing:'0.06em',textTransform:'uppercase'}}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    <tr style={{background:`${m.usedColor}10`,borderBottom:`1px solid ${P.border}30`}}>
                      <td style={{padding:'8px 10px 8px 0',fontSize:11,fontWeight:700,color:m.usedColor,fontFamily:"'DM Mono',monospace"}}>★ {m.usedShort}</td>
                      <td style={{padding:'8px 10px 8px 0'}}><AccuracyBar value={m.accuracy} color={m.usedColor}/></td>
                      <td style={{padding:'8px 10px 8px 0'}}><AccuracyBar value={m.speed} color={P.green}/></td>
                      <td style={{padding:'8px 10px 8px 0'}}><span style={{color:P.green,fontSize:14}}>✓</span></td>
                      <td style={{padding:'8px 0',fontSize:11,color:m.usedColor,fontStyle:'italic'}}>← Selected</td>
                    </tr>
                    {m.alternatives.map((alt,i)=>(
                      <tr key={i} style={{borderBottom:`1px solid ${P.border}18`}}>
                        <td style={{padding:'7px 10px 7px 0',fontSize:11,color:P.sub,fontFamily:"'DM Mono',monospace",maxWidth:130,overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'}}>{alt.name}</td>
                        <td style={{padding:'7px 10px 7px 0'}}><AccuracyBar value={alt.accuracy} color={P.accent}/></td>
                        <td style={{padding:'7px 10px 7px 0'}}><AccuracyBar value={alt.speed} color={P.green}/></td>
                        <td style={{padding:'7px 10px 7px 0'}}><span style={{fontSize:14,color:alt.free?P.green:P.red}}>{alt.free?'✓':'✗'}</span></td>
                        <td style={{padding:'7px 0',fontSize:11,color:P.muted,maxWidth:160,overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'}}>{alt.note}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Radar */}
              <div style={{flex:'0 0 230px'}}>
                <div style={{fontSize:10,color:P.muted,fontFamily:"'DM Mono',monospace",letterSpacing:'0.07em',marginBottom:4}}>RADAR — TOP 3 COMPARED</div>
                <ResponsiveContainer width="100%" height={190}>
                  <RadarChart data={m.radarMetrics} margin={{top:5,right:20,bottom:5,left:20}}>
                    <PolarGrid stroke={P.border}/>
                    <PolarAngleAxis dataKey="metric" tick={{fill:P.muted,fontSize:9}}/>
                    <PolarRadiusAxis angle={30} domain={[0,100]} tick={{fill:P.muted,fontSize:8}}/>
                    {m.radarKeys.map((key,i)=>(
                      <Radar key={key} name={key} dataKey={key} stroke={m.radarColors[i]} fill={m.radarColors[i]} fillOpacity={0.12} strokeWidth={2}/>
                    ))}
                    <Legend iconSize={7} wrapperStyle={{fontSize:10,color:P.muted}}/>
                    <Tooltip contentStyle={TT}/>
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Accuracy bar all models */}
            <div>
              <div style={{fontSize:10,color:P.muted,fontFamily:"'DM Mono',monospace",letterSpacing:'0.07em',marginBottom:6}}>ACCURACY BAR — ALL MODELS</div>
              <ResponsiveContainer width="100%" height={110}>
                <BarChart layout="vertical" margin={{left:8,right:30,top:0,bottom:0}}
                  data={[{name:m.usedShort,val:m.accuracy,fill:m.usedColor},...m.alternatives.map(a=>({name:a.name,val:a.accuracy,fill:a.free?P.accent:P.red}))]}>
                  <XAxis type="number" domain={[0,100]} tick={{fill:P.muted,fontSize:10}}/>
                  <YAxis dataKey="name" type="category" tick={{fill:P.text,fontSize:10}} width={130}/>
                  <Tooltip contentStyle={TT} formatter={v=>[`${v}%`,'Accuracy']}/>
                  <Bar dataKey="val" radius={[0,4,4,0]}>
                    {[{name:m.usedShort,val:m.accuracy,fill:m.usedColor},...m.alternatives.map(a=>({name:a.name,val:a.accuracy,fill:a.free?P.accent:P.red}))].map((e,i)=><Cell key={i} fill={e.fill}/>)}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
              <div style={{fontSize:10,color:P.muted,marginTop:4}}>
                <span style={{color:m.usedColor}}>■</span> Selected &nbsp;
                <span style={{color:P.accent}}>■</span> Free alternative &nbsp;
                <span style={{color:P.red}}>■</span> Paid
              </div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  )
}

function ReportHeader({data}){
  const pos=data.sentiment.percentages?.Positive||0,neg=data.sentiment.percentages?.Negative||0
  const mood=pos>=50?'Mostly Positive':neg>=50?'Needs Attention':'Mixed Signals'
  const moodColor=pos>=50?P.green:neg>=50?P.red:P.gold
  const stats=[{label:'Total Feedback',value:data.total_feedback,color:P.accent},{label:'Positive',value:`${pos}%`,color:P.green},{label:'Negative',value:`${neg}%`,color:P.red},{label:'Categories',value:Object.keys(data.categories.distribution).length,color:P.gold},{label:'Keywords',value:data.keywords.top_keywords.length,color:P.neutral},{label:'Pipeline (s)',value:data.pipeline_time_s,color:P.muted}]
  return(
    <div style={{background:'linear-gradient(135deg,#0D1A2D 0%,#0B1120 100%)',border:`1px solid ${P.border}`,borderRadius:16,padding:'28px 30px',marginBottom:24,position:'relative',overflow:'hidden',animation:'fadeUp 0.4s ease'}}>
      <div style={{position:'absolute',right:-60,top:-60,width:220,height:220,background:`radial-gradient(circle,${P.accent}15 0%,transparent 70%)`,borderRadius:'50%',pointerEvents:'none'}}/>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start',flexWrap:'wrap',gap:16,marginBottom:24}}>
        <div>
          <h1 style={{fontFamily:"'Playfair Display',serif",fontSize:22,fontWeight:900,color:P.text,margin:'0 0 6px',letterSpacing:'-0.02em'}}>📊 Customer Feedback Intelligence Report</h1>
          <p style={{margin:0,fontSize:13,color:P.muted}}>Generated {new Date().toLocaleString('en-IN',{dateStyle:'medium',timeStyle:'short'})} · {data.total_feedback} entries · 5 AI agents</p>
        </div>
        <div style={{background:`${moodColor}15`,border:`1.5px solid ${moodColor}50`,borderRadius:10,padding:'10px 20px',textAlign:'center'}}>
          <div style={{fontSize:10,color:P.muted,fontFamily:"'DM Mono',monospace",letterSpacing:'0.08em',marginBottom:4}}>OVERALL MOOD</div>
          <div style={{color:moodColor,fontWeight:700,fontSize:15,fontFamily:"'Playfair Display',serif"}}>{mood}</div>
        </div>
      </div>
      <div style={{display:'flex',gap:10,flexWrap:'wrap'}}>
        {stats.map(s=><div key={s.label} style={{background:`${s.color}10`,border:`1px solid ${s.color}28`,borderRadius:9,padding:'9px 18px',minWidth:90}}><div style={{fontSize:10,color:P.muted,fontFamily:"'DM Mono',monospace",letterSpacing:'0.06em'}}>{s.label.toUpperCase()}</div><div style={{fontSize:22,fontWeight:700,color:s.color,fontFamily:"'Playfair Display',serif",lineHeight:1.2,marginTop:2}}>{s.value}</div></div>)}
      </div>
    </div>
  )
}

function SentimentSection({sentiment}){
  const pieData=Object.entries(sentiment.distribution).map(([name,value])=>({name,value}))
  const CL=({cx,cy,midAngle,innerRadius,outerRadius,value})=>{const R=Math.PI/180,r=innerRadius+(outerRadius-innerRadius)*0.55,x=cx+r*Math.cos(-midAngle*R),y=cy+r*Math.sin(-midAngle*R);return <text x={x} y={y} fill="#fff" textAnchor="middle" dominantBaseline="central" fontSize={12} fontWeight={600}>{value}</text>}
  return(
    <Card style={{marginBottom:20}}>
      <SectionTitle num="01" title="Sentiment Analysis" sub="Per-entry classification using RoBERTa NLP model (cardiffnlp/twitter-roberta-base-sentiment-latest)"/>
      <div style={{display:'flex',gap:24,flexWrap:'wrap'}}>
        <div style={{flex:'0 0 220px'}}>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart><Pie data={pieData} dataKey="value" cx="50%" cy="50%" outerRadius={85} labelLine={false} label={<CL/>}>{pieData.map(e=><Cell key={e.name} fill={SENT_COLORS[e.name]}/>)}</Pie><Tooltip contentStyle={TT}/></PieChart>
          </ResponsiveContainer>
          <div style={{display:'flex',gap:12,justifyContent:'center',flexWrap:'wrap',marginTop:6}}>
            {pieData.map(e=><div key={e.name} style={{display:'flex',alignItems:'center',gap:5}}><div style={{width:8,height:8,borderRadius:'50%',background:SENT_COLORS[e.name]}}/><span style={{fontSize:12,color:P.muted}}>{e.name} ({sentiment.percentages?.[e.name]||0}%)</span></div>)}
          </div>
        </div>
        <div style={{flex:1,overflowX:'auto'}}>
          <table style={{width:'100%',borderCollapse:'collapse'}}>
            <thead><tr style={{borderBottom:`1px solid ${P.border}`}}>{['Feedback Text','Sentiment','Confidence'].map(h=><th key={h} style={{textAlign:'left',padding:'0 12px 10px 0',fontSize:11,color:P.muted,fontFamily:"'DM Mono',monospace",letterSpacing:'0.06em',textTransform:'uppercase'}}>{h}</th>)}</tr></thead>
            <tbody>{sentiment.entries.map((e,i)=><tr key={i} style={{borderBottom:`1px solid ${P.border}20`}}><td style={{padding:'9px 12px 9px 0',fontSize:13,color:P.sub,maxWidth:300,overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'}}>{e.text}</td><td style={{padding:'9px 12px 9px 0'}}><Tag label={e.sentiment} color={SENT_COLORS[e.sentiment]}/></td><td style={{padding:'9px 0',fontSize:13,color:SENT_COLORS[e.sentiment],fontFamily:"'DM Mono',monospace"}}>{(e.confidence*100).toFixed(1)}%</td></tr>)}</tbody>
          </table>
        </div>
      </div>
    </Card>
  )
}

function SummarySection({summary}){
  return(
    <Card style={{marginBottom:20}}>
      <SectionTitle num="02" title="AI Generated Summary" sub="Abstractive summarization via facebook/bart-large-cnn"/>
      <div style={{background:'#0D1525',border:`1px solid ${P.accent}30`,borderLeft:`3px solid ${P.accent}`,borderRadius:8,padding:'16px 20px',marginBottom:20}}>
        <div style={{fontSize:11,color:P.accent,fontFamily:"'DM Mono',monospace",letterSpacing:'0.08em',marginBottom:8}}>OVERALL SUMMARY</div>
        <p style={{margin:0,fontSize:14,color:P.text,lineHeight:1.85,fontStyle:'italic'}}>"{summary.overall_summary}"</p>
      </div>
      {summary.key_themes?.length>0&&<div style={{marginBottom:20}}><div style={{fontSize:11,color:P.muted,fontFamily:"'DM Mono',monospace",letterSpacing:'0.08em',marginBottom:10}}>KEY THEMES</div><div style={{display:'flex',flexDirection:'column',gap:6}}>{summary.key_themes.map((theme,i)=><div key={i} style={{display:'flex',alignItems:'flex-start',gap:10}}><div style={{width:20,height:20,borderRadius:'50%',flexShrink:0,marginTop:1,background:`${P.accent}20`,border:`1px solid ${P.accent}40`,display:'flex',alignItems:'center',justifyContent:'center',fontSize:10,color:P.accent,fontWeight:700}}>{i+1}</div><span style={{fontSize:13.5,color:P.sub,lineHeight:1.6}}>{theme}</span></div>)}</div></div>}
      {Object.keys(summary.by_sentiment||{}).length>0&&<div><div style={{fontSize:11,color:P.muted,fontFamily:"'DM Mono',monospace",letterSpacing:'0.08em',marginBottom:10}}>BY SENTIMENT GROUP</div><div style={{display:'flex',gap:12,flexWrap:'wrap'}}>{Object.entries(summary.by_sentiment).map(([label,text])=><div key={label} style={{flex:1,minWidth:200,background:`${SENT_COLORS[label]}08`,border:`1px solid ${SENT_COLORS[label]}30`,borderRadius:8,padding:'12px 14px'}}><div style={{marginBottom:6}}><Tag label={label} color={SENT_COLORS[label]}/></div><p style={{margin:0,fontSize:12.5,color:P.muted,lineHeight:1.7}}>{text}</p></div>)}</div></div>}
    </Card>
  )
}

function KeywordsSection({keywords}){
  const barData=keywords.top_keywords.slice(0,8).map(k=>({name:k.keyword,score:Math.round(k.score*100)}))
  return(
    <Card style={{marginBottom:20}}>
      <SectionTitle num="03" title="Keywords & Topic Extraction" sub="KeyBERT + YAKE + Gensim LDA + SpaCy NER"/>
      <div style={{display:'flex',gap:24,flexWrap:'wrap',marginBottom:24}}>
        <div style={{flex:1,minWidth:220}}>
          <div style={{fontSize:11,color:P.muted,fontFamily:"'DM Mono',monospace",letterSpacing:'0.06em',marginBottom:12}}>KEYWORD CLOUD</div>
          <div style={{display:'flex',flexWrap:'wrap',gap:8}}>
            {keywords.top_keywords.map((k,i)=>{const size=11+k.score*8,alpha=0.35+k.score*0.65;return <span key={i} style={{background:`rgba(56,189,248,${alpha*0.15})`,border:`1px solid rgba(56,189,248,${alpha*0.45})`,color:`rgba(56,189,248,${alpha})`,borderRadius:20,padding:'4px 13px',fontSize:size,fontWeight:500,cursor:'default',transition:'transform 0.15s',display:'inline-block'}} onMouseEnter={e=>e.currentTarget.style.transform='scale(1.08)'} onMouseLeave={e=>e.currentTarget.style.transform='scale(1)'}>{k.keyword}</span>})}
          </div>
        </div>
        <div style={{flex:'0 0 280px'}}>
          <div style={{fontSize:11,color:P.muted,fontFamily:"'DM Mono',monospace",letterSpacing:'0.06em',marginBottom:12}}>RELEVANCE SCORE (%)</div>
          <ResponsiveContainer width="100%" height={200}><BarChart data={barData} layout="vertical" margin={{left:8}}><XAxis type="number" tick={{fill:P.muted,fontSize:10}} domain={[0,100]}/><YAxis dataKey="name" type="category" tick={{fill:P.text,fontSize:11}} width={95}/><CartesianGrid strokeDasharray="3 3" stroke={P.border} horizontal={false}/><Tooltip contentStyle={TT}/><Bar dataKey="score" fill={P.accent} radius={[0,4,4,0]}/></BarChart></ResponsiveContainer>
        </div>
      </div>
      {keywords.lda_topics?.length>0&&<div style={{marginBottom:20}}><div style={{fontSize:11,color:P.muted,fontFamily:"'DM Mono',monospace",letterSpacing:'0.06em',marginBottom:10}}>LDA TOPIC CLUSTERS</div><div style={{display:'flex',gap:10,flexWrap:'wrap'}}>{keywords.lda_topics.map(t=><div key={t.topic_id} style={{background:'#0D1525',border:`1px solid ${P.border}`,borderRadius:8,padding:'10px 14px'}}><div style={{fontSize:11,color:P.gold,fontFamily:"'DM Mono',monospace",marginBottom:6}}>TOPIC {t.topic_id}</div><div style={{display:'flex',gap:6,flexWrap:'wrap'}}>{t.words.map(w=><span key={w} style={{background:`${P.gold}15`,color:P.gold,borderRadius:4,padding:'2px 8px',fontSize:11}}>{w}</span>)}</div></div>)}</div></div>}
      {(keywords.entities?.PRODUCT?.length>0||keywords.entities?.ORG?.length>0)&&<div><div style={{fontSize:11,color:P.muted,fontFamily:"'DM Mono',monospace",letterSpacing:'0.06em',marginBottom:10}}>NAMED ENTITIES</div><div style={{display:'flex',gap:16,flexWrap:'wrap'}}>{Object.entries(keywords.entities).map(([type,values])=>values.length>0?<div key={type}><div style={{fontSize:11,color:P.muted,marginBottom:6}}>{type}</div><div style={{display:'flex',gap:6,flexWrap:'wrap'}}>{values.map(v=><Tag key={v} label={v} color={P.neutral}/>)}</div></div>:null)}</div></div>}
    </Card>
  )
}

function CategoriesSection({categories}){
  const barData=Object.entries(categories.distribution).sort((a,b)=>b[1]-a[1]).map(([name,value],i)=>({name,value,fill:CAT_COLORS[i%CAT_COLORS.length]}))
  return(
    <Card style={{marginBottom:20}}>
      <SectionTitle num="04" title="Automatic Feedback Categorization" sub="Zero-shot classification via facebook/bart-large-mnli"/>
      <div style={{display:'flex',gap:24,flexWrap:'wrap'}}>
        <div style={{flex:1,minWidth:260}}><ResponsiveContainer width="100%" height={220}><BarChart data={barData}><CartesianGrid strokeDasharray="3 3" stroke={P.border} vertical={false}/><XAxis dataKey="name" tick={{fill:P.muted,fontSize:10}} angle={-12} textAnchor="end" height={40}/><YAxis allowDecimals={false} tick={{fill:P.muted,fontSize:11}}/><Tooltip contentStyle={TT}/><Bar dataKey="value" radius={[4,4,0,0]}>{barData.map((e,i)=><Cell key={i} fill={e.fill}/>)}</Bar></BarChart></ResponsiveContainer></div>
        <div style={{flex:1,minWidth:240,overflowX:'auto'}}>
          <table style={{width:'100%',borderCollapse:'collapse'}}>
            <thead><tr style={{borderBottom:`1px solid ${P.border}`}}>{['Feedback','Category','Conf.'].map(h=><th key={h} style={{textAlign:'left',padding:'0 10px 10px 0',fontSize:11,color:P.muted,fontFamily:"'DM Mono',monospace",letterSpacing:'0.06em',textTransform:'uppercase'}}>{h}</th>)}</tr></thead>
            <tbody>{categories.entries.map((e,i)=>{const ci=barData.findIndex(b=>b.name===e.category),c=CAT_COLORS[ci%CAT_COLORS.length]||P.accent;return <tr key={i} style={{borderBottom:`1px solid ${P.border}20`}}><td style={{padding:'8px 10px 8px 0',fontSize:12.5,color:P.sub,maxWidth:220,overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'}}>{e.text}</td><td style={{padding:'8px 10px 8px 0'}}><Tag label={e.category} color={c}/></td><td style={{padding:'8px 0',fontSize:12,color:c,fontFamily:"'DM Mono',monospace"}}>{(e.confidence*100).toFixed(0)}%</td></tr>})}</tbody>
          </table>
        </div>
      </div>
    </Card>
  )
}

function RecommendationsSection({recommendations}){
  return(
    <Card style={{marginBottom:20}}>
      <SectionTitle num="05" title="AI Recommendations & Action Plan" sub="Generated by google/flan-t5-base + rule-based priority & team routing engine"/>
      <div style={{display:'grid',gap:12}}>
        {recommendations.map((r,i)=>{const meta=PRIORITY_META[r.priority]||PRIORITY_META.Medium;return(
          <div key={i} style={{background:'#0D1525',border:`1px solid ${meta.color}30`,borderLeft:`3px solid ${meta.color}`,borderRadius:10,padding:'16px 20px',transition:'background 0.2s'}} onMouseEnter={e=>e.currentTarget.style.background='#0F1B34'} onMouseLeave={e=>e.currentTarget.style.background='#0D1525'}>
            <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start',flexWrap:'wrap',gap:10,marginBottom:10}}>
              <div style={{display:'flex',alignItems:'center',gap:8}}>
                <span style={{background:`${meta.color}20`,color:meta.color,border:`1px solid ${meta.color}40`,borderRadius:'50%',width:26,height:26,display:'flex',alignItems:'center',justifyContent:'center',fontSize:12,fontWeight:700,flexShrink:0}}>#{r.rank}</span>
                <span style={{fontFamily:"'Playfair Display',serif",fontSize:15,fontWeight:700,color:P.text}}>{r.category}</span>
                <span style={{fontSize:12,color:P.muted}}>({r.count} {r.count===1?'entry':'entries'})</span>
              </div>
              <div style={{display:'flex',gap:6,flexWrap:'wrap'}}><Tag label={r.priority} color={meta.color} bg={meta.bg}/><Tag label={r.team} color={P.neutral}/><Tag label={r.timeline} color={P.gold}/></div>
            </div>
            <p style={{margin:0,fontSize:13.5,color:P.sub,lineHeight:1.75}}>{r.action}</p>
          </div>
        )})}
      </div>
    </Card>
  )
}

export default function Dashboard({data,onReset}){
  return(
    <div style={{background:P.bg,minHeight:'100vh',padding:'0 0 40px'}}>
      <div style={{background:P.surface,borderBottom:`1px solid ${P.border}`,padding:'14px 24px',display:'flex',justifyContent:'space-between',alignItems:'center',position:'sticky',top:0,zIndex:100}}>
        <div style={{display:'flex',alignItems:'center',gap:10}}>
          <span style={{fontSize:20}}>🤖</span>
          <span style={{fontFamily:"'Playfair Display',serif",fontSize:15,fontWeight:700,color:P.text}}>AI Feedback Analyzer</span>
          <span style={{background:`${P.green}20`,color:P.green,border:`1px solid ${P.green}40`,borderRadius:4,padding:'2px 8px',fontSize:10,fontFamily:"'DM Mono',monospace"}}>100% FREE</span>
        </div>
        <button onClick={onReset} style={{background:`${P.accent}15`,border:`1px solid ${P.accent}40`,color:P.accent,borderRadius:7,padding:'7px 16px',fontSize:12,fontWeight:600,cursor:'pointer',fontFamily:"'DM Sans',sans-serif"}} onMouseEnter={e=>e.currentTarget.style.background=`${P.accent}25`} onMouseLeave={e=>e.currentTarget.style.background=`${P.accent}15`}>📂 New Analysis</button>
      </div>
      <div style={{maxWidth:1060,margin:'0 auto',padding:'24px 20px 0'}}>
        <ReportHeader data={data}/>
        <SentimentSection sentiment={data.sentiment}/>
        <SummarySection summary={data.summary}/>
        <KeywordsSection keywords={data.keywords}/>
        <CategoriesSection categories={data.categories}/>
        <RecommendationsSection recommendations={data.recommendations}/>
        <ModelComparisonSection/>
        <div style={{background:P.card,border:`1px solid ${P.border}`,borderRadius:12,padding:'16px 22px',display:'flex',justifyContent:'space-between',alignItems:'center',flexWrap:'wrap',gap:12,marginBottom:32}}>
          <div style={{fontSize:12,color:P.muted,fontFamily:"'DM Mono',monospace"}}>🤖 Powered by HuggingFace · RoBERTa · BART · Flan-T5 · KeyBERT · YAKE · SpaCy</div>
          <div style={{fontSize:12,color:P.muted}}>Pipeline ran in <strong style={{color:P.accent}}>{data.pipeline_time_s}s</strong></div>
        </div>
      </div>
    </div>
  )
}