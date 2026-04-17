import CalendarCard from "./calendarCard";  
import CalendarHeader from "./calendarHeader";
import CalendarGrid from "./calendarGrid";
import WeekDaysRow from "./weekDaysRow";

import { CALENDAR_CELLS, CALENDAR_TITLE, WEEK_DAYS } from "./calendarData";

function CalendarPage() {
    return(
        <div>
        <CalendarHeader title={CALENDAR_TITLE}/>

        <CalendarCard title="Calendario">
        <WeekDaysRow weekDays={WEEK_DAYS}/>
        <CalendarGrid cells={CALENDAR_CELLS}/>

        </CalendarCard>

        <CalendarCard title="objetivo de aula">
        <p>
            Nessa etapa, praticamos compenetização, porps, children e composição de componentes. O objetivo é criar um calendário funcional, utilizando os conceitos aprendidos. O foco é na estruturação dos componentes e na passagem de dados através de props, além de explorar a composição para organizar a interface do calendário.
        </p>
        </CalendarCard>
        </div>
    )
}

export default CalendarPage