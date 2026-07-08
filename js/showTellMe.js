const tellMeQuestions = [
    {
        "question": "Tell me how you would check that the brakes are working.",
        "answer": "A. Brakes should not feel spongy or slack. Brakes should be tested as you set off. The vehicle should not pull to one side."
    },
    {
        "question": "Tell me where you’d find the information for the recommended tyre pressures for this car and how tyre pressures should be checked.",
        "answer": "A. Manufacturer’s guide, use a reliable pressure gauge, check and adjust pressures when tyres are cold, don’t forget spare tyre, remember to refit valve caps."
    },
    {
        "question": "Tell me how you make sure your head restraint is correctly adjusted so it provides the best protection in the event of a crash.",
        "answer": "A. The head restraint should be adjusted so the rigid part of the head restraint is at least as high as the eye or top of the ears, and as close to the back of the head as is comfortable. Note: Some restraints might not be adjustable."
    },
    {
        "question": "Tell me how you’d check the tyres to ensure that they have sufficient tread depth and that their general condition is safe to use on the road.",
        "answer": "A.	No cuts and bulges, 1.6mm of tread depth across the central three-quarters of the breadth of the tyre, and around the entire outer circumference of the tyre."
    },
    {
        "question": "Tell me how you’d check that the headlights and tail lights are working. You don’t need to exit the vehicle.",
        "answer": "A. Explain you’d operate the switch (turn on ignition if necessary), then walk round vehicle (as this is a ‘tell me’ question, you don’t need to physically check the lights)."
    },
    {
        "question": "Tell me how you’d know if there was a problem with your anti-lock braking system.",
        "answer": "A. Warning light should illuminate if there is a fault with the anti-lock braking system."
    },
    {
        "question": "Tell me how you’d check the direction indicators are working. You don’t need to exit the vehicle.",
        "answer": "A. Explain you’d operate the switch (turn on ignition if necessary), and then walk round vehicle (as this is a ‘tell me’ question, you don’t need to physically check the lights)."
    },
    {
        "question": "Tell me how you’d check the brake lights are working on this car.",
        "answer": "A.	Explain you’d operate the brake pedal, make use of reflections in windows or doors, or ask someone to help."
    },
    {
        "question": "Tell me how you’d check the power-assisted steering is working before starting a journey.",
        "answer": "A. If the steering becomes heavy, the system may not be working properly. Before starting a journey, 2 simple checks can be made. Gentle pressure on the steering wheel, maintained while the engine is started, should result in a slight but noticeable movement as the system begins to operate. Alternatively turning the steering wheel just after moving off will give an immediate indication that the power assistance is functioning."
    },
    {
        "question": "Tell me how you’d switch on the rear fog light(s) and explain when you’d use it/them. You don’t need to exit the vehicle.",
        "answer": "A.	Operate switch (turn on dipped headlights and ignition if necessary). Check warning light is on. Explain use."
    },
    {
        "question": "Tell me how you switch your headlight from dipped to main beam and explain how you’d know the main beam is on.",
        "answer": "A.	Operate switch (with ignition or engine on if necessary), check with main beam warning light."
    },
    {
        "question": "Open the bonnet and tell me how you’d check that the engine has sufficient oil.",
        "answer": "A.	Open the bonnet and tell me how you’d check that the engine has sufficient oil. Identify dipstick/oil level indicator, describe check of oil level against the minimum and maximum markers."
    },
    {
        "question": "Open the bonnet and tell me how you’d check that the engine has sufficient engine coolant.",
        "answer": "A.	Identify high and low level markings on header tank where fitted or radiator filler cap, and describe how to top up to correct level."
    },
    {
        "question": "Open the bonnet and tell me how you’d check that you have a safe level of hydraulic brake fluid.",
        "answer": "A.	Identify reservoir, check level against high and low markings."
    }
];

const showMeQuestions = [
    {
        "question": "When it’s safe to do so, can you show me how you wash and clean the rear windscreen?",
        "answer": "Operate the rear windscreen washer and wiper controls."
    },
    {
        "question": "When it’s safe to do so, can you show me how you wash and clean the front windscreen?",
        "answer": "Operate the front windscreen washer and wiper controls."
    },
    {
        "question": "When it’s safe to do so, can you show me how you’d switch on your dipped headlights?",
        "answer": "Use the headlight control and confirm the dipped headlights are on."
    },
    {
        "question": "When it’s safe to do so, can you show me how you’d set the rear demister?",
        "answer": "Turn on rear demister."
    },
    {
        "question": "When it’s safe to do so, can you show me how you’d operate the horn?",
        "answer": "Press the horn control briefly."
    },
    {
        "question": "When it’s safe to do so, can you show me how you’d demist the front windscreen?",
        "answer": "Turn on demister."
    },
    {
        "question": "When it’s safe to do so, can you show me how you’d open and close the side window?",
        "answer": "Open the window."
    }
];


const container = document.getElementById('tellMeContainer');
tellMeQuestions.forEach((item, index) => {
    container.innerHTML += `
        <details class="question">
            <summary>
                ${index+1}. ${item.question}
            </summary>

            <p>
                ${item.answer}
            </p>
        </details>
    `;
});

const container2 = document.getElementById('showMeContainer');
showMeQuestions.forEach((item, index) => {
    container2.innerHTML += `
        <div class="show-card">
            <div class="show-header">
                Show Me #${index+1}
            </div>
            <div class="show-body">
                <h3>
                    ${item.question}
                </h3>

                <p>
                   ✔ ${item.answer}
                </p>
            </div>
        </div>
    `;
});