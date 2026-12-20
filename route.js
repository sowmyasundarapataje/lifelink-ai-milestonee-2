export async function POST(request) {
  try {
    const { bloodGroup, city, urgency, donors } = await request.json();

    if (!bloodGroup || !Array.isArray(donors)) {
      return Response.json({ error: "Blood group and donor list are required." }, { status: 400 });
    }

    const compatible = donors.filter((donor) => donor.available);
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return Response.json({
        mode: "basic",
        message: "AI is not configured yet. Showing basic matching results based on blood group, availability and location. Add GEMINI_API_KEY to enable AI explanations.",
        recommendations: compatible
          .map((d) => ({
            id: d.id,
            reason: d.bloodGroup === bloodGroup
              ? "Same blood group and currently marked available."
              : "Availability recorded; compatibility must be confirmed by a blood bank.",
            score: (d.bloodGroup === bloodGroup ? 2 : 0) + (d.city.toLowerCase() === String(city || "").toLowerCase() ? 1 : 0)
          }))
          .sort((a, b) => b.score - a.score)
      });
    }

    const prompt = `You are an assistant for a blood donation coordination demo. Do not make medical decisions or claim transfusion compatibility. A qualified blood bank must confirm every match. Analyze these available donor records for an emergency request. Request: blood group ${bloodGroup}, city ${city || "not specified"}, urgency ${urgency || "not specified"}. Donors: ${JSON.stringify(compatible)}. Return concise plain text with: (1) the donors closest to the requested city, (2) records with the same listed blood group, (3) a clear reminder that ABO/Rh compatibility, eligibility, screening and availability must be verified by hospital/blood bank staff. Do not invent facts or contact anyone.`;
    const response = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=" + encodeURIComponent(apiKey),
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
      }
    );

    const data = await response.json();
    if (!response.ok) {
      return Response.json({ error: data?.error?.message || "Gemini API request failed." }, { status: response.status });
    }
    const explanation = data?.candidates?.[0]?.content?.parts?.map((part) => part.text || "").join("\n") || "No AI explanation was returned.";
    return Response.json({ mode: "gemini", explanation });
  } catch (error) {
    return Response.json({ error: "Unable to process the matching request. Please try again." }, { status: 500 });
  }
}