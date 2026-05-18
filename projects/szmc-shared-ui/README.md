# szmc-shared-ui Library

A reusable Angular component library built with TypeScript, Angular 21+, and following best practices for scalability and maintainability.

## Components

### PocComponent
A proof-of-concept component demonstrating the library's capabilities. It displays a list of items in a grid layout with click handling and accessibility support.

**Features:**
- Standalone component
- OnPush change detection strategy
- Accessible keyboard navigation (Enter, Space keys)
- Responsive grid layout
- Typed interfaces (PocItem)

**Usage:**
```typescript
import { PocComponent, PocItem } from 'szmc-shared-ui';

@Component({
  selector: 'app-example',
  imports: [PocComponent],
  template: `
    <lib-poc
      [items]="items"
      (itemSelected)="onItemSelected($event)"
    ></lib-poc>
  `,
})
export class ExampleComponent {
  items: PocItem[] = [
    { id: '1', title: 'Item 1', description: 'Description' },
  ];

  onItemSelected(item: PocItem) {
    console.log('Selected:', item);
  }
}
```

## Development Workflow

### 1. Build the Library
```bash
npm run build  # Builds demo-app AND szmc-shared-ui
```

Or build only the library:
```bash
ng build szmc-shared-ui
```

### 2. Watch for Changes (Recommended for Development)
In a terminal, watch the library:
```bash
ng build szmc-shared-ui --watch
```

In another terminal, serve the demo-app:
```bash
ng serve demo-app
```

### 3. Testing

Run library tests:
```bash
ng test szmc-shared-ui
```

Run demo-app tests:
```bash
ng test demo-app
```

## Best Practices Applied

✅ **Standalone Components** - All components are standalone (no NgModules)  
✅ **OnPush Change Detection** - Optimized performance with OnPush strategy  
✅ **Input/Output Functions** - Using `input()` and `output()` instead of decorators  
✅ **Signals** - Using Angular signals for state management  
✅ **Accessibility** - WCAG AA compliant with proper ARIA and keyboard support  
✅ **Type Safety** - Strict TypeScript typing throughout  
✅ **Comprehensive Tests** - Unit tests for all components  
✅ **Clean Architecture** - Separation of concerns with dedicated folders  

## Exporting from the Library

All public components and types must be exported in `src/public-api.ts`:

```typescript
export * from './lib/poc/poc.component';
```

This ensures consumers can import from the package name:
```typescript
import { PocComponent, PocItem } from 'szmc-shared-ui';
```

## Using in Other Applications

1. Build the library:
   ```bash
   ng build szmc-shared-ui
   ```

2. Import components in your application:
   ```typescript
   import { PocComponent } from 'szmc-shared-ui';

   @Component({
     imports: [PocComponent],
     // ...
   })
   export class MyComponent {}
   ```

3. For npm registry publishing, configure `ng-package.json` and publish to your registry.

## Project Structure

```
projects/szmc-shared-ui/
├── src/
│   ├── lib/
│   │   ├── poc/
│   │   │   ├── poc.component.ts
│   │   │   ├── poc.component.html
│   │   │   ├── poc.component.scss
│   │   │   └── poc.component.spec.ts
│   │   └── szmc-shared-ui.ts
│   └── public-api.ts
├── ng-package.json
├── README.md
└── tsconfig.lib.json
```

## Configuration Files

- **ng-package.json** - ng-packagr configuration for building the library
- **tsconfig.lib.json** - TypeScript configuration for library compilation
- **tsconfig.lib.prod.json** - Production TypeScript configuration

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
