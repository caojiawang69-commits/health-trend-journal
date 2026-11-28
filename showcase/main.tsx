import {ArenaPanel} from '../app/arena-panel';
import React from 'react';
import {createRoot} from 'react-dom/client';
import TrendPanel from '../features/trends/panel';
import {exampleTrends} from '../features/demo/example-data';
import type {TrendRange} from '../features/trends/model';
import '../app/globals.css';
const load=async(range:TrendRange)=>exampleTrends(range);
const pipeline=['佳明 / Intervals.icu / JSON 经 API 接入','统一成一套每日数据结构','28 天个人基线标记偏离日','三路模型并发调用工具分析（SSE 流式返回）'];
const demo = <main className="content demo-page"><header className="heading demo-hero"><div><h1>Health Trend Journal</h1><p>把穿戴设备数据接进来，用个人基线找出异常，再让三个模型同时查数、交叉验证。以下为合成演示数据。</p>
 <ol className="pipeline">{pipeline.map((x,i)=><li key={x}><span>{i+1}</span>{x}</li>)}</ol></div></header>
 <ArenaPanel forceDemo/>
 <h2 className="demo-section">模型读取的数据：四年趋势与偏离标记</h2>
 <TrendPanel load={load}/></main>;
const site='https://health-trend-journal.caojiawang69.workers.dev';
function Welcome(){
  return <main className="content demo-page"><section className="card sign-in-card">
    <h1>我的健康空间</h1><p className="muted">连接自己的 Garmin 账号，回看步数和睡眠记录。</p>
    <nav aria-label="账号与演示" style={{display:'flex',gap:16,alignItems:'center',flexWrap:'wrap'}}>
      <a className="primary" href={site+'/account/space'}>登录个人空间</a>
      <a href={site+'/account/register'}>创建账号</a>
      <a href="?view=demo#arena">体验公开演示</a>
    </nav></section></main>;
}
const showDemo=new URLSearchParams(location.search).get('view')==='demo'||location.hash==='#arena';
createRoot(document.getElementById('root')!).render(showDemo?demo:<Welcome/>);