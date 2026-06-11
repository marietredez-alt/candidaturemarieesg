const { chromium } = require('playwright-core');

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 430, height: 860 } });
  const page = await ctx.newPage();
  const base = 'file:///C:/Users/m.tredez-ext/Projects/esg-prototype/';

  // ── 1. Page de tests ──────────────────────────────────────
  await page.goto(base + 'tests.html');
  await page.waitForTimeout(500);
  await page.screenshot({ path: 'ss_01_tests.png', fullPage: true });
  console.log('1/7 tests.html');

  // ── 2. Formulaire initial — bouton désactivé (CGU non cochée) ──
  await page.goto(base + 'index.html');
  await page.click('button.btn-primary');
  await page.waitForTimeout(300);
  await page.screenshot({ path: 'ss_02_form_initial.png' });
  console.log('2/7 formulaire initial');

  // ── 3. Erreurs inline — champs invalides ─────────────────────
  await page.fill('#f-prenom', '');
  await page.fill('#f-nom', '');
  await page.fill('#f-email', 'pasunemail');
  await page.fill('#f-tel', '123');
  await page.locator('#f-prenom').blur();
  await page.locator('#f-nom').blur();
  await page.locator('#f-email').blur();
  await page.locator('#f-tel').blur();
  await page.waitForTimeout(200);
  await page.screenshot({ path: 'ss_03_form_errors.png' });
  console.log('3/7 erreurs inline');

  // ── 4. AC1.e — numéro déjà existant ──────────────────────────
  await page.fill('#f-prenom', 'Marie');
  await page.fill('#f-nom', 'Leblanc');
  await page.fill('#f-email', 'marie@test.fr');
  await page.fill('#f-tel', '+33 7 77 77 77 77');
  await page.check('#f-cgu');
  await page.waitForTimeout(200);
  await page.click('#btn-creer');
  await page.waitForTimeout(300);
  await page.screenshot({ path: 'ss_04_existing_phone.png' });
  console.log('4/7 numéro existant (AC1.e)');

  // ── 5. Écran OTP — bon numéro de téléphone ────────────────────
  await page.fill('#f-tel', '+33 6 12 34 56 78');
  await page.waitForTimeout(200);
  await page.click('#btn-creer');
  await page.waitForTimeout(400);
  await page.screenshot({ path: 'ss_05_otp_screen.png' });
  console.log('5/7 écran OTP');

  // ── 6. Code invalide → erreur + réessai immédiat ─────────────
  await page.fill('#otp-code', '000000');
  await page.click('#btn-otp-validate');
  await page.waitForTimeout(300);
  await page.screenshot({ path: 'ss_06_otp_wrong_code.png' });
  console.log('6/7 code invalide (réessai immédiat)');

  // ── 7. AC4.d — limite atteinte (appel direct de reachOtpLimit) ──
  await page.evaluate(() => { window.reachOtpLimit(); });
  await page.waitForTimeout(300);
  await page.screenshot({ path: 'ss_07_otp_blocked.png' });
  console.log('7/7 limite OTP atteinte (AC4.d)');

  // ── 8. Popin "Contactez-nous" ─────────────────────────────────
  await page.click('#otp-blocked .btn-next');
  await page.waitForTimeout(300);
  await page.screenshot({ path: 'ss_08_contact_modal.png' });
  console.log('8/8 popin contact');

  await browser.close();
  console.log('\nToutes les captures OK');
})().catch(e => { console.error('ERREUR:', e.message); process.exit(1); });
