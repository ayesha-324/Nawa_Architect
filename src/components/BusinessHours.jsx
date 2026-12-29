import React, { useEffect, useState } from "react";
import { ChevronDown, Clock } from "lucide-react";

const karachiTime = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit",
  hourCycle: "h23",
  timeZone: "Asia/Karachi",
});
function isOpen(now) {
  const hour = Number(karachiTime.format(now));
  return hour >= 9 && hour < 20;
}
const days = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];
const weekday = new Intl.DateTimeFormat("en-US", {
  timeZone: "Asia/Karachi",
  weekday: "long",
});
export default function BusinessHours() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const refresh = () => setNow(new Date());
    const timer = setInterval(refresh, 15000);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, []);
  const today = weekday.format(now);
  return (
    <details className="weekly" id="visit">
      <summary>
        <Clock size={20} aria-hidden="true" />
        <span className="scheduleLabel">
          <strong>Studio hours</strong>
          <span>Daily · 9:00 AM – 8:00 PM PKT</span>
        </span>
        <span className="liveState" aria-live="polite">
          {isOpen(now) ? "Open now" : "Closed now"}
        </span>
        <ChevronDown size={19} aria-hidden="true" />
      </summary>
      <table aria-label="Weekly opening hours in Karachi time">
        <tbody>
          {days.map((day) => (
            <tr key={day} aria-current={day === today ? "date" : undefined}>
              <th scope="row">{day}</th>
              <td>
                <time dateTime="09:00">9:00 AM</time> –{" "}
                <time dateTime="20:00">8:00 PM</time>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </details>
  );
}
