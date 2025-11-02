
const BMI = (height: number, mass: number) : number => {

	return mass / (height ** 2);
};

const calculateBMI = (height: number, mass: number) : void => {

	const bmi = Math.round( BMI(height / 100, mass) * 100 ) / 100;

	if (bmi < 18.5) {
		console.log("Underweight, BMI:", bmi);
	}
	else if (bmi < 25) {
		console.log("Normal, BMI:", bmi);
	}
	else if (bmi < 30) {
		console.log("Overweight, BMI:", bmi);
	}
	else {
		console.log("Obese, BMI:", bmi);
	}
};

export default calculateBMI;