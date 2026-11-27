import { useEffect } from "react";
import { GiftCard } from "../../components/GiftCard";

export default function GiftsList() {
  useEffect(() => {
    document.title = "Presentes de Natal da Jubs | Lista de Desejos";
  }, []);

  return (
    <div className="gifts-page">
      <img
        src="/images/santa.png"
        alt="papei noel"
        className="gifts-santa"
      />
      <main>
        <section className="gifts-panel">
          <GiftCard
            giftName="Luminária Aquecedora de Velas"
            imgSrc="/images/image.png"
            url="https://www.mercadolivre.com.br/luminaria-aquecedora-de-velas-eurylia-dourado-e-laranja-para-aromaterapia/p/MLB80093134?product_trigger_id=MLB80093134&attributes=STRUCTURE_COLOR-SCREEN_COLOR%3ALaranja%20%7C%20Dourado%2CVOLTAGE%3AMLB80093134&pdp_filters=item_id%3AMLB7726116572&applied_product_filters=MLB80093134&picker=true&quantity=1"
          />
          <GiftCard
            giftName="Funko Pop Michael Jackson"
            imgSrc="/images/image (1).png"
            url="https://www.mercadolivre.com.br/funko-pop-rocks-michael-jackson-bad-tour-metallic/p/MLB69620788"
          />
          <GiftCard
            giftName="Essential Braé Oil Blend Repair"
            imgSrc="/images/image (2).png"
            url="https://www.mercadolivre.com.br/essential-brae-oil-blend-repair-oleo-60ml-danificados-reparador-capilar/p/MLB62652438?pdp_filters=item_id%3AMLB4418916359&from=gshop&matt_tool=51266944&matt_word=&matt_source=google&matt_campaign_id=22090354289&matt_ad_group_id=173090575596&matt_match_type=&matt_network=g&matt_device=c&matt_creative=727882730592&matt_keyword=&matt_ad_position=&matt_ad_type=pla&matt_merchant_id=735098639&matt_product_id=MLB62652438-product&matt_product_partition_id=2492480047382&matt_target_id=pla-2492480047382&cq_src=google_ads&cq_cmp=22090354289&cq_net=g&cq_plt=gp&cq_med=pla&gad_source=4&gad_campaignid=22090354289&gbraid=0AAAAAD93qcBZb-DZvZV9glkkQAV4XzlWl&gclid=CjwKCAjwnvTUBhBoEiwAZNDxZ09Xc7q-bEFPSdVRvHHuav9XkbB6Dp2VEehAnwNfOsdrMhoRu2HBjhoCLzEQAvD_BwE"
          />
          <GiftCard
            giftName="Kit Nutri Rose Shampoo e Cond"
            imgSrc="/images/image (3).png"
            url="https://www.mercadolivre.com.br/kit-nutri-rose-shampoo-250ml-cond-125ml-leave-in-30ml/p/MLB29721710#polycard_client=recommendations_pdp-p2p&reco_backend=ranker_compl_marketplace&reco_model=fallback_complementarios&reco_client=pdp-p2p&reco_item_pos=0&reco_backend_type=low_level&reco_id=a20d6495-70f5-4e30-9dd2-38752201840e&wid=MLB4683616331&sid=recos"
          />
          <GiftCard
            giftName="Sandália Moleca - Tam 38"
            imgSrc="/images/image (4).png"
            url="https://www.mercadolivre.com.br/sandalia-moleca-tira-tripla-all-black-strass-flatform/up/MLBU5316095953?attributes=COLOR%3APreto%2CSIZE%3AMLBU5316095953&picker=true&quantity=1"
          />
          <GiftCard
            giftName="Agenda Planejamento 2027"
            imgSrc="/images/image (5).png"
            url="https://iscooldisc.com.br/produto/AGPDRUA007-A27/agenda-planejamento-1-dia-por-pagina-minimalista-marsala-2027"
          />
        </section>
      </main>
    </div>
  );
}
