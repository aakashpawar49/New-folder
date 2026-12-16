// A percentage or a count in the thousands: "68%", "1,650 tests". Not a version such as "Express 5".
const MEASURED = /\d%|\d,\d{3}/;

// Renders text where **double asterisks** mark emphasised phrases.
// A phrase that carries a measured result gets the highlighter; the rest are set bold.
const RichText = ({ text }) => (
  <>
    {text.split(/(\*\*[^*]+\*\*)/g).map((part, i) => {
      if (!(part.startsWith('**') && part.endsWith('**'))) return part;
      const phrase = part.slice(2, -2);
      return MEASURED.test(phrase) ? (
        <mark key={i}>{phrase}</mark>
      ) : (
        <strong key={i} className="font-[650]">
          {phrase}
        </strong>
      );
    })}
  </>
);

export default RichText;
