import { Flash, PageIntro } from "@/components/bits";
import { loadBrand } from "@/lib/settings";
import { saveSettings } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export default async function SettingsPage({ searchParams }: { searchParams: Promise<{ saved?: string; error?: string }> }) {
  const [brand, query] = await Promise.all([loadBrand(), searchParams]);
  await requirePermission("settings.write");
  return (
    <div className="narrow">
      <PageIntro kicker="Settings" title="Desk and the read flag." lede="readEnabled lets READ_COUNT file. Turn it off to leave the filed count unchanged." />
      <Flash saved={query.saved} error={query.error} />
      <form action={saveSettings} className="fields">
        <label>
          Product name
          <input name="companyName" defaultValue={brand.companyName} />
        </label>
        <label>
          Support email
          <input name="supportEmail" type="email" defaultValue={brand.supportEmail} />
        </label>
        <label>
          Desk name
          <input name="deskName" defaultValue={brand.deskName} />
        </label>
        <label className="check">
          <input type="checkbox" name="readEnabled" defaultChecked={brand.readEnabled} />
          readEnabled
        </label>
        <button className="btn btn-sepia" type="submit">
          Save settings
        </button>
      </form>
    </div>
  );
}
