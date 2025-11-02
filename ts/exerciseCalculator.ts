
interface Result {
	periodLength: number;
	trainingDays: number;
	success: boolean;
	rating: 1 | 2 | 3;
	ratingDescription: string;
	target: number;
	average: number;
}

const input: number[] =
	new Array( Math.round( Math.random() * 10 + 5 ) )
		.fill(0)
		.map(() => {

			switch ( Math.round( Math.random() * 4 ) ) {
				case 0: case 1:
					return Math.round( Math.random() * 10 ) / 2;
				case 2:
					return 0;
				case 3: case 4:
					return Math.round( Math.random() * 4 );
			}
		});

const check = (hours: number[], targetAverage: number): Result => {

	const trainingDays: number = hours.reduce((sum, i) => sum + (i > 0 ? 1 : 0), 0);
	const average: number = hours.reduce((sum, i) => sum + i, 0) / hours.length;

	let rating: 1 | 2 | 3;
	let ratingDescription: string;

	const coef = average / targetAverage;

	if (coef < 0.9) {

		rating = 1;
		ratingDescription = "You ought to put more efforts and time into your trainings!";
	}
	else if (coef < 1.1) {

		rating = 2;
		ratingDescription = "You're doing well enough!";
	}
	else {

		rating = 3;
		ratingDescription = "You've actually overperfomed! Don't forget to take pauses and rest";
	}

	return {
		periodLength: hours.length,
		trainingDays,
		success: average >= targetAverage,
		rating,
		ratingDescription,
		target: targetAverage,
		average
	};
};

console.log(input);
console.log( check(input, 2) );