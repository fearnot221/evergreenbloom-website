import { Link } from 'react-router-dom';
import { ArrowUpRightIcon } from '../components/icons';
import { Page, useDocumentTitle } from '../components/page';
import { display } from '../data/display-copy';
import { snapshot } from '../data/festival';
import '../styles/pages.css';

export default function PartnersPage() {
  useDocumentTitle(display.pages.partners);
  return (
    <Page
      title={display.pages.partners}
      lede="這裡列出第二屆松櫻祭的合作單位與贊助夥伴，先以當年度為主。"
      className="partners"
    >
      <section className="partner-list" aria-labelledby="list-title">
        <h2 className="display section-title" id="list-title">
          {display.sections.partnerList}
        </h2>
        <div className="partner-copy">
          {snapshot.sponsors.map((sponsor) => (
            <p className="partner-statement" key={sponsor.id}>
              {sponsor.note}
            </p>
          ))}
          <p className="note">正式標誌將保留原始比例與核准色彩，不會重新繪製。</p>
        </div>
      </section>
      <section className="join" aria-labelledby="shops-title">
        <h2 className="display section-title" id="shops-title">
          {display.sections.shops}
        </h2>
        <p>第二屆已公告特約商店。合作店家與優惠內容請以官方社群公告為準。</p>
        <Link className="button" to="/news/partner-shops">
          特約商店公告
          <ArrowUpRightIcon size={16} weight="bold" aria-hidden="true" />
        </Link>
      </section>
    </Page>
  );
}
