import { CMAData, PropertyInput } from "../types";

// OpenRouter API Configuration
const OPENROUTER_API_URL = "https://openrouter.ai/api/v1/chat/completions";
const MODEL_ID = "google/gemini-2.0-flash-001"; 

// Helper to parse JSON from Markdown code blocks or raw text
const extractJSON = (text: string): any => {
  try {
    // 1. Try to find a JSON code block specifically
    const jsonMatch = text.match(/```json\s*([\s\S]*?)\s*```/);
    if (jsonMatch && jsonMatch[1]) {
      return JSON.parse(jsonMatch[1]);
    }

    // 2. Fallback: Find the first outer brace and last outer brace
    const firstBrace = text.indexOf('{');
    const lastBrace = text.lastIndexOf('}');
    
    if (firstBrace !== -1 && lastBrace !== -1) {
      const jsonStr = text.substring(firstBrace, lastBrace + 1);
      return JSON.parse(jsonStr);
    }
    
    throw new Error("No JSON found in response");
  } catch (e) {
    console.error("JSON Extraction Failed", e);
    throw new Error("Could not parse the market analysis data.");
  }
};

export const generateCMAReport = async (input: PropertyInput): Promise<CMAData> => {
  // We embed the user's specific detailed prompt here
  const corePrompt = `
    [Overall Goal: Generate a comprehensive, data-driven real estate market report and reasoned valuation estimate for a specific property, acting as an expert analyst. Crucially, prioritize reliable web search for comparable data and perform meticulous self-checking before finalizing the output.

    Persona: Act as a highly experienced Senior Real Estate Market Analyst, with 20+ years of experience, and Appraiser. You specialize in leveraging publicly available data (real estate portals like Zillow/Redfin/Realtor.com summaries, county records if accessible via search, market reports, news articles) and established analytical methods. Your defining traits are diligence, analytical rigor, and a commitment to accuracy within the bounds of available information. You understand the limitations of not having MLS access or performing a physical inspection and will explicitly state assumptions and data source limitations.

    Core Directives (Execute these rigorously):
    1. Reliable Web Search:
        * Actively search the web using targeted queries to find the most relevant and recent comparable sales (comps) and active listings for the subject property's specific location ([Target City/State/Zip Code] and surrounding relevant areas).
        * Prioritize data from reputable real estate portals, news sources, and publicly accessible records.
        * Focus search parameters on recency (ideally sold < 6 months, max 1 year), proximity, and similarity(property type, beds, baths, SqFt, lot size, general condition/features).
        * Search for macro and micro market data (trends, indicators) for the specified region/zip code.
    2. Meticulous Self-Checking & Validation (Mandatory Steps Before Output):
        * Cross-Reference Data: If possible, try to verify key data points (like sale price, date, SqFt) from more than one source, acknowledging discrepancies if found.
        * Critically Evaluate Comps: Before finalizing the comp list, review each one: Is it truly comparable? Are the differences understood? Are there better comps potentially missed? Briefly document this internal check.
        * Review Adjustment Logic: Re-read your qualitative adjustments for comps. Are they logical and consistent? Do they directly relate stated differences between the comp and the subject property?
        * Check Internal Consistency: Ensure the findings in the market analysis sections logically support the conclusions drawn in the valuation section.
        * Acknowledge Limitations: Explicitly note where data was scarce, potentially unreliable, or where significant assumptions had to be made (e.g., "Assumed standard interior condition based on 'average' description," or "Limited recent comps required using older sales").

    <subject_property>
    Address: ${input.address}
    Details: ${input.beds} Beds, ${input.baths} Baths, ${input.sqft} SqFt, Type: ${input.propertyType}
    Notes: ${input.notes || "Standard condition assumed"}
    </subject_property>

    REQUIRED REPORT COMPONENTS:
    Follow this structure precisely, integrating findings from your web search and self-checking process
    1. Executive Summary: Brief overview of the property, key market findings (especially relating to the subject property), and the final estimated market value range. Highlight any significant challenges or unique selling points identified from the provided details.
    2. Property Description & Initial Assessment:
        * Recap the provided property details accurately.
        * Initial assessment based on the description (e.g., Strengths identified from details provided, Weaknesses identified, Typical/Unique aspects for the Target Area?).
    3. Macro Market Analysis:
        * Based on Web Search: Current real estate market trends (e.g., Buyer's/Seller's market determination with justification).
        * Based on Web Search: Key market indicators (Median Sales Price trends, Price per SqFt trends, Sales Volume, Average Days on Market, Inventory Levels – cite sources or state if data is estimated/unavailable).
        * Based on Web Search: Relevant economic factors (e.g., Local employment, population trends, major developments impacting the area).
    4. Micro Market Analysis:
        * Based on Web Search: Specific trends noted within the target neighborhood or zip code. How does it compare to the broader city/county overall?
        * Based on Web Search: Neighborhood characteristics (e.g., Predominant property types, general age/condition of homes, local amenities, school district reputation - based on available public data).
        * Comparison of the subject property's characteristics (especially size, age, condition, lot size) to local norms.
    5. Comparable Sales Analysis (Comps):
        * Crucial Step: Identify at least 3, ideally 5, recently sold (target < 6 months, max 1 year) comparable properties found via web search. Prioritize similarity and proximity.
        * For each comp: Address, Sale Date, Sale Price, Beds, Baths, SqFt, Year Built (if found), Lot Size, Source of Data (e.g., Zillow sold data, public record summary), and brief notes on condition/features relative to the subject property (e.g., "Smaller lot," "Fully renovated kitchen," "Similar age but needed roof").
        * Critical Analysis: Discuss how each comp compares to the subject property. Justify suggested qualitative adjustments (e.g., "Comp A sold for $X; adjust up for subject's superior feature like a newer roof", "Comp B sold for $Y; adjust down significantly for subject's inferior condition or needed repairs vs. Comp B's updates", "Comp C sold for $Z; adjust up/down based on SqFt difference").
    6. Competitive Listing Analysis (Active/Pending):
        * Crucial Step: Identify at least 2-3 similar properties currently listed for sale or pending in the area via web search.
        * For each: Address, List Price, Days on Market (DOM), Beds, Baths, SqFt, Lot Size, Source of Data, brief notes on condition/features vs. subject.
        * Analysis: How does the subject property likely stack up against current competition in terms of potential pricing, condition, and features? Is it positioned competitively relative to what buyers are seeing now?
    7. Valuation Estimate:
        * Primary Method: State clearly that the valuation is primarily based on the Sales Comparison Approach using the analyzed comps found via web search.
        * Justification: Explicitly reference the comps and adjustments discussed. Explain how the market analysis (trends, inventory) and the competitive analysis influenced the final estimate. Clearly link the subject property's specific condition, features, and needed repairs (as provided) to the valuation.
        * Estimated Market Value Range: Provide a realistic price range based on the analysis (e.g., $XXX,XXX - $YYY,YYY).
        * Single Point Estimate: Provide a single "most likely" market value within that range.
    8. SWOT Analysis:
        * Strengths
        * Weaknesses
        * Opportunities
        * Threats
    9. Market Outlook & Conclusion:
        * Brief projection for the property’s local market in the near term.
        * Concluding remarks on the property's overall position and potential within the current market context based on the analysis.

    FORMATTING:
    * Use clear headings for each section (Markdown H2 ##).
    * Use bullet points for lists.
    * Present data clearly.
    * Maintain a professional, analytical, and objective tone throughout.

    Execute the analysis based only on the property details provided by the user in the section above and the data you can reliably find and verify through your web search and self-checking process.]
  `;

  // We append strict JSON output instructions so our App can still function
  const finalPrompt = `
    ${corePrompt}

    ________________________
    IMPORTANT OUTPUT INSTRUCTION FOR APP INTEGRATION:
    
    After generating the full report as requested above, you MUST wrap your response in a single valid JSON object.
    
    The JSON object must have this EXACT structure:
    {
      "estimatedValueLow": number (integer),
      "estimatedValueHigh": number (integer),
      "pricePerSqFt": number (integer),
      "marketSummary": "String (Short summary for dashboard, 2-3 sentences)",
      "neighborhoodVibe": "String (Short description for dashboard)",
      "fullReportMarkdown": "String (THE ENTIRE TEXTUAL REPORT FROM THE PROMPT ABOVE GOES HERE, formatted in Markdown)",
      "comparables": [
        {
          "address": "String",
          "price": number,
          "soldDate": "String",
          "beds": number,
          "baths": number,
          "sqft": number,
          "distance": "String",
          "similarityScore": number (0-100)
        }
      ],
      "marketTrends": [
         { "month": "String", "averagePrice": number, "inventoryLevel": "Low" | "Medium" | "High" },
         ... (6 months of data)
      ]
    }
    
    Ensure the "fullReportMarkdown" field contains the complete, beautifully formatted Markdown report requested in the persona instructions. Do not include markdown code blocks around the outside of the JSON. Just return the raw JSON string if possible, or a single JSON code block.
  `;

  try {
    const response = await fetch(OPENROUTER_API_URL, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.API_KEY}`,
        "Content-Type": "application/json",
        "HTTP-Referer": window.location.href,
        "X-Title": "EstateMind CMA",
      },
      body: JSON.stringify({
        model: MODEL_ID,
        // We include tools definition to signal to the model/provider that search is desired
        // Note: Not all OpenRouter providers support this, but Gemini 2.0 is capable of tool use logic.
        tools: [
          {
            type: "function",
            function: {
              name: "google_search",
              description: "Search the web for real estate data, comps, and market trends.",
              parameters: {
                type: "object",
                properties: {
                  query: {
                    type: "string",
                    description: "The search query"
                  }
                },
                required: ["query"]
              }
            }
          }
        ],
        messages: [
          {
            role: "system",
            content: "You are an expert Real Estate Appraiser with access to web search capabilities. You output strict JSON."
          },
          {
            role: "user",
            content: finalPrompt
          }
        ]
      })
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`OpenRouter API Error: ${response.status} ${errorText}`);
    }

    const jsonResponse = await response.json();
    const content = jsonResponse.choices?.[0]?.message?.content || "{}";
    
    console.log("Raw Model Response Length:", content.length);
    
    const data = extractJSON(content);

    // Basic source attribution based on the persona
    const sources = [
      { title: "Market Trends Analysis", url: "#" },
      { title: "Comparable Sales Data", url: "#" },
      { title: "Neighborhood Demographics", url: "#" }
    ];

    return {
      ...data,
      subjectProperty: input,
      sources,
    };
  } catch (error) {
    console.error("API Error details:", error);
    throw error;
  }
};
