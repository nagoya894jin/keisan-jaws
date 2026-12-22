// 計算の確認。実行: npm test（期待値は税率表からの手計算）
import assert from "node:assert";
import * as t from "../src/utils/tax.ts";
import { furusatoLimit, medicalRefund, type Person } from "../src/utils/deduction.ts";
const M = 10000;
const eq = (a: number, b: number, m: string) => assert.strictEqual(a, b, `${m}: ${a} != ${b}`);
[[0,0],[74,74],[220,74],[360,116],[500,144],[660,176],[850,195],[2000,195]].forEach(([r,d]) => eq(t.salaryIncomeDeduction(r*M), d*M, `給与所得控除${r}`));
[[489,104],[489.0001,67],[655,67],[655.0001,62],[2350,62],[2350.0001,48],[2400.0001,32],[2450.0001,16],[2500.0001,0]].forEach(([x,b]) => eq(t.basicDeductionIncomeTax(x*M), b*M, `基礎控除${x}`));
eq(t.basicDeductionResident(400*M), 43*M, "住民税の基礎控除");
eq(t.incomeTaxOf(1950000), Math.floor(97500*1.021/100)*100, "税率の境目");
eq(t.incomeTaxOf(40000000), Math.floor((18000000-4796000)*1.021/100)*100, "最高税率");
eq(t.calcTaxes(104*M, 0).incomeTax, 0, "年収178万円は所得税ゼロ");
eq(t.calcTaxes(45*M, 0).residentTax, 0, "年収119万円は住民税ゼロ");
const d: t.SimInput = { workStyle:"employee", mainIncome:500*M, sideRevenue:100*M, expenses:20*M, filing:"white", hasSpouse:false, dependents:0 };
const w = t.simulate(d,"white"), b = t.simulate(d,"blue65");
eq(w.incomeTax,162800,"白 所得税"); eq(w.residentTax,320500,"白 住民税"); eq(w.takeHome,4566700,"白 手取り");
eq(b.incomeTax,98000,"青 所得税"); eq(b.residentTax,255500,"青 住民税"); eq(w.totalTax-b.totalTax,129800,"節税額");
const f = t.simulate({ ...d, hasSpouse:true, dependents:2 },"white");
eq(f.incomeTax,Math.floor(1430000*.05*1.021/100)*100,"家族 所得税"); eq(f.residentTax,221500,"家族 住民税");
for (const workStyle of ["employee","freelance"] as const) for (let s=0;s<=2000;s+=100) for (let u=0;u<=3000;u+=50) {
  const p = { ...d, workStyle, mainIncome:s*M, sideRevenue:u*M, expenses:u*M*.3, hasSpouse:s%200===0, dependents:u%6 };
  const x=t.simulate(p,"white"), y=t.simulate(p,"blue65");
  assert(Number.isFinite(x.takeHome) && x.totalTax>=0 && y.totalTax<=x.totalTax, JSON.stringify(p));
}
const s = t.salaryTakeHome(500*M, 500*M/12, 0, 0, false);
eq(s.socialInsurance, Math.round(5e6*(.0495+.00115+.0915+.005)), "社会保険料"); eq(s.takeHome, 5e6-s.socialInsurance-s.totalTax, "手取り");
// ふるさと納税・医療費控除
const base: Person = { workStyle:"employee", income:500*M, hasSpouse:false, dependents:0, students:0, otherDeduction:0 };
// 年収500万円：所得割235,500円×20%÷84.895%＋2,000円＝57,480円
eq(furusatoLimit(base).incomeLevy, 235500, "所得割"); eq(furusatoLimit(base).limit, 57000, "ふるさと納税 500万円");
eq(furusatoLimit({ ...base, income:1360*M }).limit, 277000, "ふるさと納税 1,360万円"); eq(furusatoLimit({ ...base, income:100*M }).limit, 0, "住民税なし");
const med = medicalRefund(base, 50*M, 0);
eq(med.deduction, 40*M, "医療費控除"); eq(med.incomeTaxCut, 20400, "医療費 所得税"); eq(med.residentTaxCut, 40000, "医療費 住民税");
eq(medicalRefund(base, 10*M, 0).totalCut, 0, "10万円以下"); eq(medicalRefund({ ...base, income:200*M }, 20*M, 0).threshold, 63000, "所得の5%"); eq(medicalRefund(base, 500*M, 0).deduction, 200*M, "上限200万円");
console.log("計算テスト：すべて合格");
if (process.argv[2]) { for (const g of [450,500,550,660,664,665,666,670,850,1000]) { const r=t.salaryTakeHome(g*M,g*M/12,0,0,false); console.log(g,r.takeHome,(r.takeHome/g/100).toFixed(1)+"%",r.socialInsurance) } const c=t.salaryTakeHome(500*M,500*M/12,0,0,true); console.log("40歳",c.takeHome,c.socialInsurance) }
