import { useEffect, useRef, useState } from "react";
import { Calendar, ChevronLeft, ChevronRight, X } from "lucide-react";
import {
  CalendarHeader,
  CalendarPopover,
  ClearButton,
  DatePickerWrapper,
  DayCell,
  DayGrid,
  DayHeader,
  IconSlot,
  MonthYear,
  NavButton,
  TriggerContainer,
  TriggerText,
} from "./DatePicker.styles";
import type { DatePickerProps } from "./DatePicker.types";
import { FormField } from "../Form/FormField";

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const DAY_NAMES = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

function getDaysInMonth(year: number, month: number): number {
  return new Date(year, month + 1, 0).getDate();
}

function getFirstDayOfMonth(year: number, month: number): number {
  return new Date(year, month, 1).getDay();
}

function isSameDay(a: Date, b: Date): boolean {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

function isDateDisabled(date: Date, minDate?: Date, maxDate?: Date): boolean {
  if (minDate) {
    const min = new Date(
      minDate.getFullYear(),
      minDate.getMonth(),
      minDate.getDate(),
    );

    if (date < min) {
      return true;
    }
  }

  if (maxDate) {
    const max = new Date(
      maxDate.getFullYear(),
      maxDate.getMonth(),
      maxDate.getDate(),
    );

    if (date > max) {
      return true;
    }
  }

  return false;
}

function defaultFormatDate(date: Date): string {
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function formatAccessibleDate(date: Date): string {
  return date.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

function parseDateString(str: string): Date | null {
  if (!str) {
    return null;
  }

  const parts = str.split("-");

  if (parts.length !== 3) {
    return null;
  }

  const year = parseInt(parts[0], 10);
  const month = parseInt(parts[1], 10);
  const day = parseInt(parts[2], 10);

  if (isNaN(year) || isNaN(month) || isNaN(day)) {
    return null;
  }

  return new Date(year, month - 1, day);
}

function formatDateToString(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function addDays(date: Date, amount: number): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + amount);
}

function addMonths(date: Date, amount: number): Date {
  return new Date(date.getFullYear(), date.getMonth() + amount, date.getDate());
}

function startOfWeek(date: Date): Date {
  return addDays(date, -date.getDay());
}

function endOfWeek(date: Date): Date {
  return addDays(date, 6 - date.getDay());
}

type RangePhase = "from" | "to";

export function DatePicker({
  name,
  label,
  value,
  onChange,
  placeholder = "Select date...",
  size = "md",
  disabled = false,
  clearable = false,
  minDate,
  maxDate,
  formatDate,
  error,
  required,
  helperText,
  mode = "single",
  nameFrom,
  nameTo,
  valueFrom,
  valueTo,
  className,
  style,
  ref,
}: DatePickerProps) {
  const isRange = mode === "range";

  const parsedValue = parseDateString(value ?? "");
  const parsedFrom = parseDateString(valueFrom ?? "");
  const parsedTo = parseDateString(valueTo ?? "");

  const today = new Date();

  const getInitialViewDate = (): Date => {
    if (isRange) {
      return parsedFrom ?? parsedTo ?? today;
    }

    return parsedValue ?? today;
  };

  const [open, setOpen] = useState(false);
  const [viewYear, setViewYear] = useState(() =>
    getInitialViewDate().getFullYear(),
  );
  const [viewMonth, setViewMonth] = useState(() =>
    getInitialViewDate().getMonth(),
  );
  const [rangePhase, setRangePhase] = useState<RangePhase>("from");

  const [focusedDate, setFocusedDate] = useState<Date | null>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) {
      return;
    }

    const handleClickOutside = (e: MouseEvent) => {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
        if (isRange) {
          setRangePhase("from");
        }
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [open, isRange]);

  // Keep the visible month in sync when the selected value changes from the
  // outside. Done during render (not in an effect) to avoid cascading renders.
  const syncKey = isRange ? (valueFrom ?? "") : (value ?? "");
  const [lastSyncKey, setLastSyncKey] = useState(syncKey);

  if (syncKey !== lastSyncKey) {
    setLastSyncKey(syncKey);

    const synced = isRange ? parsedFrom : parsedValue;

    if (synced) {
      setViewYear(synced.getFullYear());
      setViewMonth(synced.getMonth());
    }
  }

  // Move DOM focus to the keyboard-focused day while the calendar is open.
  useEffect(() => {
    if (!open || !focusedDate || !gridRef.current) {
      return;
    }

    const cell = gridRef.current.querySelector<HTMLButtonElement>(
      `[data-date="${formatDateToString(focusedDate)}"]`,
    );

    cell?.focus();
  }, [open, focusedDate, viewMonth, viewYear]);

  const getDisplayValue = (): string => {
    if (!isRange) {
      if (!parsedValue) {
        return "";
      }

      return formatDate
        ? formatDate(parsedValue)
        : defaultFormatDate(parsedValue);
    }

    if (!parsedFrom && !parsedTo) {
      return "";
    }

    const formatter = formatDate ?? defaultFormatDate;

    if (parsedFrom && parsedTo) {
      return `${formatter(parsedFrom)} - ${formatter(parsedTo)}`;
    }

    if (parsedFrom) {
      return `${formatter(parsedFrom)} - ...`;
    }

    return "";
  };

  const displayValue = getDisplayValue();

  const hasRangeValue = isRange ? !!(parsedFrom || parsedTo) : !!parsedValue;

  const handleSelect = (clickedDate: Date) => {
    if (!isRange) {
      onChange?.(name ?? "", formatDateToString(clickedDate));
      setOpen(false);

      return;
    }

    if (rangePhase === "from") {
      onChange?.(nameFrom ?? "", formatDateToString(clickedDate));
      setRangePhase("to");

      return;
    }

    // rangePhase === "to"
    if (!parsedFrom) {
      // No from date yet — treat as new from
      onChange?.(nameFrom ?? "", formatDateToString(clickedDate));
      setRangePhase("to");

      return;
    }

    if (isSameDay(clickedDate, parsedFrom)) {
      // Same date clicked twice — clear both and reset
      onChange?.(nameFrom ?? "", "");
      onChange?.(nameTo ?? "", "");
      setRangePhase("from");

      return;
    }

    if (clickedDate >= parsedFrom) {
      // Clicked date is after or equal to from — set as to
      onChange?.(nameTo ?? "", formatDateToString(clickedDate));
      setRangePhase("from");
      setOpen(false);

      return;
    }

    // Clicked date is before from — swap: clicked becomes from, old from becomes to
    onChange?.(nameTo ?? "", formatDateToString(parsedFrom));
    onChange?.(nameFrom ?? "", formatDateToString(clickedDate));
    setRangePhase("from");
    setOpen(false);
  };

  const handleClear = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isRange) {
      onChange?.(nameFrom ?? "", "");
      onChange?.(nameTo ?? "", "");
      setRangePhase("from");
    } else {
      onChange?.(name ?? "", "");
    }
  };

  const openCalendar = () => {
    const base = (isRange ? (parsedFrom ?? parsedTo) : parsedValue) ?? today;

    setViewYear(base.getFullYear());
    setViewMonth(base.getMonth());
    setFocusedDate(base);
    setOpen(true);
  };

  const closeCalendar = () => {
    setOpen(false);
    if (isRange) {
      setRangePhase("from");
    }
  };

  const handleTriggerClick = () => {
    if (disabled) {
      return;
    }

    if (open) {
      closeCalendar();
    } else {
      openCalendar();
    }
  };

  const handleTriggerKeyDown = (e: React.KeyboardEvent) => {
    if ((e.key === "Enter" || e.key === " ") && !disabled) {
      e.preventDefault();
      if (open) {
        closeCalendar();
      } else {
        openCalendar();
      }
    }

    if (e.key === "Escape") {
      closeCalendar();
    }
  };

  const handleGridKeyDown = (e: React.KeyboardEvent) => {
    if (!focusedDate) {
      return;
    }

    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      if (!isDateDisabled(focusedDate, minDate, maxDate)) {
        handleSelect(focusedDate);
      }

      return;
    }

    if (e.key === "Escape") {
      closeCalendar();

      return;
    }

    let next: Date | null = null;

    switch (e.key) {
      case "ArrowLeft":
        next = addDays(focusedDate, -1);
        break;
      case "ArrowRight":
        next = addDays(focusedDate, 1);
        break;
      case "ArrowUp":
        next = addDays(focusedDate, -7);
        break;
      case "ArrowDown":
        next = addDays(focusedDate, 7);
        break;
      case "Home":
        next = startOfWeek(focusedDate);
        break;
      case "End":
        next = endOfWeek(focusedDate);
        break;
      case "PageUp":
        next = addMonths(focusedDate, -1);
        break;
      case "PageDown":
        next = addMonths(focusedDate, 1);
        break;
      default:
        return;
    }

    e.preventDefault();
    setFocusedDate(next);
    if (next.getMonth() !== viewMonth || next.getFullYear() !== viewYear) {
      setViewYear(next.getFullYear());
      setViewMonth(next.getMonth());
    }
  };

  const goToPrevMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const goToNextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const daysInMonth = getDaysInMonth(viewYear, viewMonth);
  const firstDay = getFirstDayOfMonth(viewYear, viewMonth);

  const cells: { day: number; currentMonth: boolean }[] = [];

  const prevMonthDays = getDaysInMonth(
    viewMonth === 0 ? viewYear - 1 : viewYear,
    viewMonth === 0 ? 11 : viewMonth - 1,
  );

  for (let i = firstDay - 1; i >= 0; i--) {
    cells.push({ day: prevMonthDays - i, currentMonth: false });
  }

  for (let d = 1; d <= daysInMonth; d++) {
    cells.push({ day: d, currentMonth: true });
  }

  const remaining = 42 - cells.length;

  for (let d = 1; d <= remaining; d++) {
    cells.push({ day: d, currentMonth: false });
  }

  return (
    <FormField
      label={label}
      error={error}
      helperText={helperText}
      required={required}
      className={className}
      style={style}
    >
      <DatePickerWrapper ref={wrapperRef}>
        <TriggerContainer
          ref={ref}
          $size={size}
          $error={!!error}
          $disabled={disabled}
          role="combobox"
          aria-haspopup="true"
          aria-expanded={open}
          aria-label={label ?? placeholder}
          tabIndex={disabled ? -1 : 0}
          onClick={handleTriggerClick}
          onKeyDown={handleTriggerKeyDown}
        >
          <TriggerText $hasValue={hasRangeValue}>
            {displayValue || placeholder}
          </TriggerText>
          {clearable && hasRangeValue ? (
            <ClearButton
              type="button"
              onClick={handleClear}
              aria-label="Clear date"
            >
              <X size={14} />
            </ClearButton>
          ) : (
            <IconSlot aria-hidden="true">
              <Calendar size={14} />
            </IconSlot>
          )}
        </TriggerContainer>

        {open && (
          <CalendarPopover role="dialog" aria-label="Calendar">
            <CalendarHeader>
              <NavButton
                type="button"
                onClick={goToPrevMonth}
                aria-label="Previous month"
              >
                <ChevronLeft size={16} />
              </NavButton>
              <MonthYear>
                {MONTHS[viewMonth]} {viewYear}
              </MonthYear>
              <NavButton
                type="button"
                onClick={goToNextMonth}
                aria-label="Next month"
              >
                <ChevronRight size={16} />
              </NavButton>
            </CalendarHeader>

            <DayGrid ref={gridRef} onKeyDown={handleGridKeyDown} role="grid">
              {DAY_NAMES.map((dayName) => (
                <DayHeader key={dayName}>{dayName}</DayHeader>
              ))}
              {cells.map((cell, i) => {
                if (!cell.currentMonth) {
                  return (
                    <DayCell
                      key={i}
                      type="button"
                      $currentMonth={false}
                      $selected={false}
                      $today={false}
                      disabled
                      tabIndex={-1}
                    >
                      {cell.day}
                    </DayCell>
                  );
                }

                const date = new Date(viewYear, viewMonth, cell.day);
                const isToday = isSameDay(date, today);
                const isDisabled = isDateDisabled(date, minDate, maxDate);

                if (isRange) {
                  const isRangeStart = parsedFrom
                    ? isSameDay(date, parsedFrom)
                    : false;
                  const isRangeEnd = parsedTo
                    ? isSameDay(date, parsedTo)
                    : false;
                  const isInRange =
                    parsedFrom && parsedTo
                      ? date > parsedFrom && date < parsedTo
                      : false;

                  return (
                    <DayCell
                      key={i}
                      type="button"
                      $currentMonth={true}
                      $selected={false}
                      $today={isToday}
                      $rangeStart={isRangeStart}
                      $rangeEnd={isRangeEnd}
                      $inRange={isInRange}
                      disabled={isDisabled}
                      data-date={formatDateToString(date)}
                      tabIndex={
                        focusedDate && isSameDay(date, focusedDate) ? 0 : -1
                      }
                      aria-label={formatAccessibleDate(date)}
                      aria-pressed={isRangeStart || isRangeEnd}
                      onClick={() => handleSelect(date)}
                    >
                      {cell.day}
                    </DayCell>
                  );
                }

                const isSelected = parsedValue
                  ? isSameDay(date, parsedValue)
                  : false;

                return (
                  <DayCell
                    key={i}
                    type="button"
                    $currentMonth={true}
                    $selected={isSelected}
                    $today={isToday}
                    disabled={isDisabled}
                    data-date={formatDateToString(date)}
                    tabIndex={
                      focusedDate && isSameDay(date, focusedDate) ? 0 : -1
                    }
                    aria-label={formatAccessibleDate(date)}
                    aria-pressed={isSelected}
                    onClick={() => handleSelect(date)}
                  >
                    {cell.day}
                  </DayCell>
                );
              })}
            </DayGrid>
          </CalendarPopover>
        )}
      </DatePickerWrapper>
    </FormField>
  );
}

DatePicker.displayName = "DatePicker";
