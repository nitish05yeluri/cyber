import React, { useEffect } from 'react';

const GoogleCalendarButton = () => {
  useEffect(() => {
    // Ensure the Google Calendar scheduling button is initialized after the component mounts
    const scriptLoaded = () => {
      // Check if the `calendar` object exists (which is injected by the Google script)
      if (window.calendar && window.calendar.schedulingButton) {
        window.calendar.schedulingButton.load({
          url: 'https://calendar.google.com/calendar/appointments/schedules/AcZssZ27cZbPvEHKNrs9rOy2ffpnCuSaiP8obJmIP93iTl-dUuP_1uQO75VJYSwdzl_1EPJVWG6Hp02f?gv=true',
          color: '#039BE5',
          label: 'Schedule a Meeting',
          target: document.getElementById('calendar-button-container'), // This targets the div where the button will be rendered
        });
      } else {
        // Retry loading the button after a short delay
        setTimeout(scriptLoaded, 100);
      }
    };

    // Ensure the button is loaded after the page has finished loading
    if (document.readyState === 'complete') {
      scriptLoaded();
    } else {
      window.addEventListener('load', scriptLoaded);
    }

    return () => {
      // Cleanup event listeners when the component unmounts
      window.removeEventListener('load', scriptLoaded);
    };
  }, []);

  return (
    <div id="calendar-button-container">
      {/* The button will be rendered here by Google Calendar's script */}
    </div>
  );
};

export default GoogleCalendarButton;
