import { useEffect, useState } from "react";
import {
  Calendar,
  dateFnsLocalizer,
} from "react-big-calendar";

import {
  format,
  parse,
  startOfWeek,
  getDay,
} from "date-fns";

import { enUS } from "date-fns/locale";

import "react-big-calendar/lib/css/react-big-calendar.css";

import { getCalendar } from "../services/calendarService";

const locales = {
  "en-US": enUS,
};

const localizer = dateFnsLocalizer({
  format,
  parse,
  startOfWeek,
  getDay,
  locales,
});

export default function WorkoutCalendar() {
  const userId = localStorage.getItem("userId");

  const [events, setEvents] = useState([]);

  useEffect(() => {
    loadCalendar();
  }, []);

  async function loadCalendar() {
    try {
      const response = await getCalendar(userId);

      const data = response.data.map((workout) => ({
        title: workout.workoutName,
        start: new Date(workout.workoutDate),
        end: new Date(workout.workoutDate),
        allDay: true,
        workout,
      }));

      setEvents(data);
    } catch (error) {
      console.error("Calendar Error:", error);
    }
  }

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Workout Calendar</h2>

      <Calendar
        localizer={localizer}
        events={events}
        startAccessor="start"
        endAccessor="end"
        style={{ height: 700 }}
        onSelectEvent={(event) => {
          alert(
            `Workout: ${event.workout.workoutName}
Duration: ${event.workout.duration} minutes
Calories: ${event.workout.caloriesBurned}
Date: ${event.workout.workoutDate}`
          );
        }}
      />
    </div>
  );
}