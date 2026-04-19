export const processQuery = (msg) => {
  msg = msg.toLowerCase();

  // ✅ Improved SUV + price understanding
  if (msg.includes("suv") && (msg.includes("20") || msg.includes("under"))) {
    return {
      action: "FILTER",
      type: "SUV",
      maxPrice: 2000000,
      reply:
        "Here are the SUVs under 20 lakhs. These models offer great performance and space.",
    };
  }

  // fallback SUV
  if (msg.includes("suv")) {
    return {
      action: "FILTER",
      type: "SUV",
      reply: "Showing all SUV cars available 🚗",
    };
  }

  // ✅ Compare
  if (msg.includes("compare")) {
    return {
      action: "COMPARE",
      reply: "Comparing our top models side by side.",
    };
  }

  // ✅ Booking
  if (msg.includes("test drive")) {
    return {
      action: "BOOK",
      model: "Falcon X",
      city: "Kochi",
      reply: "I've filled the test drive form for you.",
    };
  }

  // ✅ Recommendation
  if (msg.includes("family")) {
    return {
      action: "RECOMMEND",
      reply:
        "Falcon X is a great choice for families due to its space and comfort.",
    };
  }

  // ✅ Currency
  if (msg.includes("dollar")) {
    return {
      action: "CURRENCY",
      currency: "USD",
      reply: "Switching prices to dollars.",
    };
  }

  // ✅ Cheapest car
  if (msg.includes("cheapest")) {
    return {
      action: "CHEAPEST",
      reply: "Here is the most affordable car available.",
    };
  }

  return {
    action: "NONE",
    reply: "Try asking things like SUVs under 20 lakhs or compare cars.",
  };
};