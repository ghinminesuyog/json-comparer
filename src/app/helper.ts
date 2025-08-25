import { Injectable } from "@angular/core";
import { AbstractControl, ValidatorFn, Validators } from "@angular/forms";

export const jsonValidator: ValidatorFn = Validators.compose([
    Validators.required,
    (control: AbstractControl<string>) => {
        if (!control.value) return null; // required validator will handle empty case
        try {
            JSON.parse(control.value);
            return null
        } catch (error) {
            console.log(error)
            return { invalidJson: { value: control.value } }
        }
    }
])!

export interface JsonDifferenceObject {
    differenceObjectFor1: JsonKeyDiff,
    differenceObjectFor2: JsonKeyDiff
}

export enum DifferenceTypes {
    Equal = 'Equal',
    Unequal = 'Unequal',
    Missing = 'Missing',
    Extra = 'Extra',
    DifferentType = 'DifferentType'
}

export interface JsonKeyDiff {
    [key: string]: DifferenceTypes
}

@Injectable({ providedIn: 'root' }) export class HelperService {


    compareJSONs(json1: JSON, json2: JSON): JsonDifferenceObject {
        const differenceObjectFor1 = this.getDifferences(json1, json2);
        const differenceObjectFor2 = this.getDifferences(json2, json1);

        return {
            differenceObjectFor1: differenceObjectFor1,
            differenceObjectFor2: differenceObjectFor2
        };
    }

    getDifferences(
        targetObject: { [key: string | number]: any },
        baselineObject: { [key: string | number]: any }):
        JsonKeyDiff {
        const baselineObjectCopy = JSON.parse(JSON.stringify(baselineObject))
        const differences: JsonKeyDiff = {};

        for (const targetObjectKey in targetObject) {
            if (baselineObjectCopy[targetObjectKey]) {
                differences[targetObjectKey] =
                    baselineObjectCopy[targetObjectKey] === targetObject[targetObjectKey]
                        ? DifferenceTypes.Equal : DifferenceTypes.Unequal
                    ;
            } else {
                differences[targetObjectKey] = DifferenceTypes.Extra
            }
            delete baselineObjectCopy[targetObjectKey];
        }
        for (const baselineKey in baselineObjectCopy) {
            differences[baselineKey] = DifferenceTypes.Missing;
        }
        return differences;
    }

    readFileAsJson(file: File): Promise<string> {
        const reader = new FileReader();
        reader.readAsText(file);

        return new Promise((resolve, rejects) => {
            reader.onload = () => {
                try {
                    const fileResult = reader.result as string
                    const parsedJson = JSON.parse(fileResult);
                    resolve(fileResult)
                } catch (error) {
                    console.error(error)
                    rejects('Invalid_JSON')
                }
            }
            reader.onerror = (error) => {
                console.error(error);
                rejects('Upload_Error')
            }
        })
    }
}