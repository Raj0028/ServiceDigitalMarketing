import InquiryForm from "../InquiryForm";

export default function InquiryFormExample() {
  return (
    <InquiryForm 
      platform="Facebook Ads" 
      onSubmit={(data) => console.log("Form submitted:", data)}
    />
  );
}
