import '@testing-library/jest-dom/extend-expect';
import { render } from '@testing-library/react';
// import 'mutationobserver-shim';
import React from 'react';
import Member from '../../../interfaces/member';
import PersonCard from './person-card';

const member: Member = {
    imageName: 'No-Face.png',
    linkedin: '',
    name: '',
    posteI18nKey: '',
    texteI18nKey: '',
};

test('PersonCard renders correctly', () => {
    const { queryByTestId } = render(
        <PersonCard
            member={member}
            backBackgroundColor="#ffffff"
            folder="members"
        />,
    );

    expect(queryByTestId('teamcard-test')).toBeTruthy();
});
