"use client";

import { useState } from "react";

export function CategoryControls() {
  const [filterOpen, setFilterOpen] = useState(false);
  const [sortOpen, setSortOpen] = useState(false);
  const [sort, setSort] = useState("ÖNERİLEN");
  return <>
    <div className="category-tools">
      <button onClick={() => setFilterOpen(!filterOpen)} aria-expanded={filterOpen}>☷ FİLTRELE <small>(6)</small></button>
      <span>8 ÜRÜN</span>
      <button onClick={() => setSortOpen(!sortOpen)} aria-expanded={sortOpen}>SIRALA: {sort}⌄</button>
    </div>
    {filterOpen && <div className="filter-panel"><div><b>KATEGORİ</b><label><input type="checkbox" defaultChecked/> Midi Elbise <small>12</small></label><label><input type="checkbox"/> Mini Elbise <small>8</small></label></div><div><b>BEDEN</b><div className="filter-sizes">{["XS","S","M","L"].map((size) => <button key={size}>{size}</button>)}</div></div><div><b>RENK</b><div className="filter-colors"><i style={{background:"#171717"}}/><i style={{background:"#ddd2c1"}}/><i style={{background:"#75828d"}}/><i style={{background:"#733b35"}}/></div></div><button className="apply-filter" onClick={() => setFilterOpen(false)}>8 ÜRÜNÜ GÖSTER</button></div>}
    {sortOpen && <div className="sort-panel">{["ÖNERİLEN","YENİDEN ESKİYE","FİYAT: ARTAN","FİYAT: AZALAN"].map((option) => <button key={option} onClick={() => { setSort(option); setSortOpen(false); }}>{option}</button>)}</div>}
    <div className="filter-chips"><button>Midi Elbise ×</button><button>Yeni Sezon ×</button><button>İndirimli ×</button><a>TEMİZLE</a></div>
  </>;
}
