import { PageIntro, TextLink } from "@/components/shared";
import { company } from "@/data/company";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "კონფიდენციალურობა",
  description: "როგორ ვიყენებთ ინფორმაციას, როცა VoltNet-ს უკავშირდებით ან უკუზარს ითხოვთ.",
  path: "/privacy",
  indexable: false,
});

export default function PrivacyPage() {
  return (
    <>
      <PageIntro items={[{ href: "/privacy", label: "კონფიდენციალურობა" }]} label="მონაცემთა დამუშავება"
        title="კონფიდენციალურობა" description="როგორ ვამუშავებთ საიტზე დატოვებულ მონაცემებს." />
      <section className="section-pad container">
        <div className="prose-block privacy-content">
          <h2>უკუზარის მოთხოვნა</h2>
          <p>WhatsApp-ის ღილაკით იხსნება შეტყობინების მონახაზი არჩეული მომსახურებით. ტექსტის შეცვლა შეგიძლიათ. მოთხოვნას მხოლოდ მას შემდეგ მივიღებთ, რაც შეტყობინებას WhatsApp-ში გამოგვიგზავნით. დასაკავშირებლად თქვენს WhatsApp ნომერს გამოვიყენებთ.</p>
          <p>როცა საიტზე ელფოსტით გაგზავნის ფორმა ხელმისაწვდომია, ის ითხოვს სახელს, ტელეფონის ნომერს და სამუშაოს მოკლე აღწერას. საიტის სერვერი ამ ინფორმაციას ელფოსტის მიწოდების სერვისით აგზავნის კომპანიის მისამართზე.</p>
          <h2>რისთვის გამოიყენება მონაცემები</h2>
          <p>მოწოდებულ ინფორმაციას ვიყენებთ თქვენთან დასაკავშირებლად და თქვენს მოთხოვნაზე პასუხის გასაცემად.</p>
          <h2>საიტის სტატისტიკა</h2>
          <p>საიტის გამოყენების სტატისტიკისთვის ვიყენებთ Vercel Web Analytics-ს და Google Analytics-ს. ისინი აღრიცხავენ ნანახ გვერდებს და დაჭერებს ზარისა და WhatsApp-ის ღილაკებზე. Google Analytics ამისთვის იყენებს cookie-ფაილებს. ამ მონაცემებით თქვენი პიროვნების დადგენა არ ხდება.</p>
          <h2>კონტაქტი</h2>
          {company.email ? <p>მონაცემების დამუშავების შესახებ შეგიძლიათ მოგვწეროთ ელფოსტაზე <a className="underline" href={`mailto:${company.email}`}>{company.email}</a>.</p>
            : <p>მონაცემების დამუშავებისთვის პასუხისმგებელი პირის საკონტაქტო ინფორმაცია დაემატება.</p>}
          <TextLink href="/contact#proposal">საკონტაქტო ინფორმაცია</TextLink>
        </div>
      </section>
    </>
  );
}
