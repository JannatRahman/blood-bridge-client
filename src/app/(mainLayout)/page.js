import Banner from "@/components/Banner";
import BloodDonationBenefits from "@/components/BloodDonationBenefits";
import ContactUs from "@/components/ContactUs";
import LimitedDonationCards from "@/components/LimitedDonationCards";


export default function Home() {
  return (
    <div className="bg-slate-50/60 dark:bg-slate-950 font-sans">
     <Banner/>
     <LimitedDonationCards/>
     <ContactUs/>
     <BloodDonationBenefits/>
     
    </div>
  );
}
