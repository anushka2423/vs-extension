# Publish karke Cursor mein use karo – simple steps

## Step 1: package.json edit karo

`package.json` kholo. Line 6–7 pe ye change karo:

- **YOUR_PUBLISHER_ID** → apna naam ya username (e.g. `anushka`)
- **YOUR_USERNAME** (repository URL mein) → apna GitHub username (agar nahi hai to koi bhi rakh do, baad mein change kar sakte ho)

Save karo.

---

## Step 2: Publisher banao

1. Browser mein jao: **https://marketplace.visualstudio.com/manage**
2. Microsoft account se **Sign in** karo.
3. **Create Publisher** pe click karo.
4. **Publisher ID** wahi likho jo tumne package.json mein dala (e.g. `anushka`). Baaki details bharo → Create.

---

## Step 3: Token lo

1. Jao: **https://dev.azure.com** → same Microsoft account se login.
2. Top right **User settings** → **Personal access tokens**.
3. **+ New Token** → naam do (e.g. `publish`) → **Create**.
4. Scope mein **Marketplace** → **Manage** select karo.
5. **Create** karo → jo **token** dikhe use **copy** kar lo (dubara nahi dikhega).

---

## Step 4: Terminal se login

Terminal kholo, ye type karo (apna publisher ID likhna):

```bash
cd "/Users/anushka_101/Desktop/importants/new extension/mai-ka-ladle"
npx -y @vscode/vsce login anushka
```

(agar publisher ID alag hai to `anushka` ki jagah woh likho.)

Jab **Personal Access Token** maange, paste karo (Step 3 wala). Enter.

---

## Step 5: Publish karo

Same folder mein:

```bash
npx -y @vscode/vsce publish
```

Thoda wait karo. Jab tak "Successfully published" jaise message aaye.

---

## Step 6: Cursor mein install karo

1. Cursor kholo.
2. **Extensions** open karo (sidebar ya Cmd+Shift+X).
3. Search karo: **Mai Ka Ladle**.
4. **Install** karo.
5. **Cmd+Shift+P** dabao → type **Play Meaw Sound** → Enter. Ya **Cmd+Alt+M** dabao.

Ho gaya.

---

## Short list (cheat sheet)

| # | Kya karna hai |
|---|----------------|
| 1 | package.json mein YOUR_PUBLISHER_ID aur YOUR_USERNAME replace karo |
| 2 | marketplace.visualstudio.com/manage → Create Publisher |
| 3 | dev.azure.com → New Token (Marketplace Manage) → copy |
| 4 | Terminal: `npx -y @vscode/vsce login PUBLISHER_ID` → token paste |
| 5 | Terminal: `npx -y @vscode/vsce publish` |
| 6 | Cursor → Extensions → "Mai Ka Ladle" search → Install |

Bas itna. Publish ke baad Cursor mein install karte hi extension kaam karega.
