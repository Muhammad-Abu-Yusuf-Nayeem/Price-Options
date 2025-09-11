import PriceOption from "./PriceOption";

const PriceOptions = () => {
  const priceOptions = [
    {
      id: 1,
      name: "Basic Plan",
      price: 1500,
      currency: "BDT",
      duration: "per month",
      features: [
        "Access to gym equipment",
        "Locker facility",
        "1 free fitness assessment",
        "Open 6 days a week",
      ],
    },
    {
      id: 2,
      name: "Standard Plan",
      price: 2500,
      currency: "BDT",
      duration: "per month",
      features: [
        "All Basic Plan benefits",
        "Unlimited group fitness classes",
        "Free nutrition consultation (monthly)",
        "Extended hours access",
      ],
    },
    {
      id: 3,
      name: "Premium Plan",
      price: 4000,
      currency: "BDT",
      duration: "per month",
      features: [
        "All Standard Plan benefits",
        "Personal trainer (4 sessions/month)",
        "Sauna & steam room access",
        "Priority support",
      ],
    },
    {
      id: 4,
      name: "Annual Membership",
      price: 25000,
      currency: "BDT",
      duration: "per year",
      features: [
        "Unlimited gym access",
        "Free fitness assessments",
        "Discount on personal training sessions",
        "2 guest passes per month",
        "Exclusive member events",
      ],
    },
  ];

    return (
      <div className="m-12">
        <h2 className="text-5xl"> Best Prices in the town</h2>
        <div className="grid grid-cols-4 gap-6 ">
          {priceOptions.map((option) => (
            <PriceOption key={option.id} option={option}></PriceOption>
          ))}
        </div>
      </div>
    );
};

export default PriceOptions;
