// Word-timed captions, spelled by hand against the voiceover. "word@start"; | splits caption cards.
const RAW = `Ab@0 tumhara@.1 laptop@.52|ek@.84 GIANT*@1.08 AI*@1.56|bilkul@2 FREE*@2.52 mein@2.7|borrow@2.82 kar@3.04 sakta@3.2 hai@3.48 ~3.62
Us@3.86 AI@3.94 ko@4.18 run@4.36|karne@4.5 ke@4.78 liye@4.86|8*@5.08 heavy*@5.34|graphics*@5.64 cards*@5.98 chahiye@6.26 ~6.66
Par@6.78 tumhare@6.88 laptop@7.2 ko@7.48|ek@7.7 bhi@7.94 NAHI*@8.12 ~8.52
Kyunki@8.58 NVIDIA*@8.78 ise@9.28|tumhare@9.52 liye@9.82|khud@10 run@10.2 karta@10.38 hai@10.66 ~10.85
Toh@11 chalo,@11.16|exact@11.54 setup*@11.86|dekhte@12.16 hain@12.46 ~12.75
Step@13.08 1*@13.3|OpenCode*@13.92 install@14.26 karo@14.5 ~14.9
Ye@15.1 Mac,*@15.16|Windows*@15.68 aur@15.84 Linux*@16.04|ke@16.24 liye@16.46 ek@16.56 free*@16.66|coding@16.9 agent@17.14 hai@17.46 ~17.7
Bilkul@17.82 Claude*@18.22 Code*@18.62 jaisa@18.82 ~19.25
Step@19.6 2*@19.84|ek@20.48 free*@20.56 API*@20.86 key*@21.2 lo@21.42 ~21.7
build.nvidia.com*@21.88 par@22.98 jao@23.08|sign*@23.56 in*@23.74 karo@23.84 aur@24.22|Generate*@24.44 API*@24.8 Key*@25.2|par@25.46 click@25.58 karo@25.74 ~26.15
Step@26.4 3*@26.62|ise@27.18 plug*@27.3 in*@27.46 karo@27.58 ~27.82
OpenCode@27.84 mein@28.48|NVIDIA*@28.62 choose@29.02 karo@29.22|aur@29.48 apni@29.64 key*@29.86|paste*@30.04 kar@30.3 do@30.42 ~30.75
Step@31.02 4*@31.22|model*@31.68 select@32.02 karo@32.32 ~32.65
Iska@32.8 naam@33 hai@33.18|Nemotron*@33.24 3*@33.78 Ultra*@34.04 ~34.6
Ye@34.88 ek@34.96 baar@35.26 mein@35.48|ek@35.66 MILLION*@35.92 tokens*@36.3|read@36.58 kar@36.9 sakta@37 hai@37.22 ~37.45
Aur@37.62 NVIDIA@37.74 ke@38.16|according@38.26 ye@38.48|baaki@38.74 bade@39.08|open@39.28 models@39.48 se@39.78|up@39.94 to@40.04 5*@40.14 times*@40.52|faster*@40.76 hai@41.12 ~41.35
Step@41.7 5*@41.94|ise@42.58 ek@42.7 job*@42.8 do@43 ~43.3
Ye@43.52 khud@43.62|PLAN*@43.82 karta@44.02 hai@44.32|CODE*@44.6 likhta@44.76 hai@45.02|TEST*@45.4 karta@45.56 hai@45.88|aur@46.24 jo@46.32 break*@46.44 ho@46.68|use@46.86 FIX*@47.06 karta@47.36 hai@47.58 ~47.95
Aur@48.28 ek@48.52|important*@48.7 baat@48.96|ye@49.58 ek@49.68|FREE*@49.8 TRIAL*@50.04 hai@50.4 ~50.6
Aur@50.72 NVIDIA@50.8|jo@51.24 tum@51.36 bhejte@51.5 ho@51.75|use@51.84 LOG*@52.04 kar@52.24|sakta@52.42 hai@52.66 ~52.85
Isliye@52.92|NO*@53.14 passwords*@53.36|aur@53.66 NO*@54.04|client*@54.28 work*@54.48 ~55.05
Tumhe@55.38 kisi@55.92|giant*@56.14 computer*@56.6|ki@57.04 zaroorat@57.2 nahi@57.58 ~57.98
Bas@58.04 ek@58.12 FREE*@58.28|KEY*@58.66 chahiye@58.82 ~59.35
Comment@59.52 karo@59.74|BORROW*@59.96|aur@60.58 main@60.68 tumhe@60.75|poora@60.9 setup*@61.18|bhej@61.36 dunga@61.55 ~62.2`;
export const CARDS = [];
for (const line of RAW.split('\n')) {
  const [body, end] = line.split('~'), cs = body.trim().split('|').map(c => c.trim().split(/\s+/).map(w => { const i = w.lastIndexOf('@'); let s = w.slice(0, i); const hot = s.endsWith('*'); if (hot) s = s.slice(0, -1); return { s, hot, t: +w.slice(i + 1) }; }));
  cs.forEach((w, i) => CARDS.push({ w, t0: w[0].t - 0.04, t1: i + 1 < cs.length ? cs[i + 1][0].t - 0.04 : +end }));
}
