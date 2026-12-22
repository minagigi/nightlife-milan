import CrmSoftNav from '@/components/crm/CrmSoftNav';
import './crm.css';

const CRM_ISOLATION_CSS = `[data-public-site-chrome='true'],.nlm-header{display:none!important}body{padding-bottom:0!important}`;

export default function CrmLayout({ children }: { children: React.ReactNode }) {
  return (
    <div data-crm-page="true" className="contents">
      <style dangerouslySetInnerHTML={{ __html: CRM_ISOLATION_CSS }} />
      <CrmSoftNav>{children}</CrmSoftNav>
    </div>
  );
}
