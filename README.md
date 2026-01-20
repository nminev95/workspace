# React Hook Form Validation Mismatch – Minimal Reproduction

> **Created with CodeSandbox**

## Overview

This repository contains a minimal reproduction of a validation issue caused by an incorrect initial state passed to the `useForm` hook from **react-hook-form**.

The issue occurred because the initial values object contained an incorrect field name, causing the form values and validation schema to fall out of sync. This resulted in an error being shown in the input field upon submission.

## The Problem

- `useForm` was initialized with a default value that did not match the registered input name
- This mismatch caused:
  - Incorrect validation behavior
  - Unexpected error state on form submission

## The Solution

- Corrected the field name in the initial state passed to `useForm`
- Once the names aligned, validation and form values behaved as expected

A working example demonstrating the fix is available here:

**CodeSandbox:**  
https://codesandbox.io/p/devbox/5pxjy6

## Why This Repository Is Partial

This repository intentionally includes only a minimal subset of the original project:

- The actual fix took approximately **2 minutes**
- Creating a clean, isolated sandbox took approximately **30 minutes**
- Only the code required to demonstrate the issue and solution is included

This keeps the example focused, easy to review, and free from unrelated complexity.

## Security Considerations

I use **CodeSandbox** to share runnable examples because I am frequently sent developer-targeted malware or supply-chain attack attempts disguised as technical assessments or coding tasks, particularly via LinkedIn.

Using a sandboxed environment helps ensure isolation and reduces risk when reviewing third-party code.

## Summary

- Minimal reproduction of a real-world bug
- Clear demonstration of the root cause and fix
- Shared safely using a sandboxed environment

---

Kind regards,  
Niki
