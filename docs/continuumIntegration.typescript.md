# `continuumIntegration` Submodule <a name="`continuumIntegration` Submodule" id="@cdktn/provider-aws.continuumIntegration"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### ContinuumIntegration <a name="ContinuumIntegration" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable, cdktn.ITerraformResource, cdktn.ITerraformDependable, cdktn.ITerraformAddressable, cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/continuum_integration | aws_continuum_integration}.

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.Initializer"></a>

```typescript
import { continuumIntegration } from '@cdktn/provider-aws'

new continuumIntegration.ContinuumIntegration(scope: Construct, id: string, config: ContinuumIntegrationConfig)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.Initializer.parameter.id">id</a></code> | <code>string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.Initializer.parameter.config">config</a></code> | <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationConfig">ContinuumIntegrationConfig</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.Initializer.parameter.id"></a>

- *Type:* string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `config`<sup>Required</sup> <a name="config" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationConfig">ContinuumIntegrationConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.addOverride">addOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.overrideLogicalId">overrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.resetOverrideLogicalId">resetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.toHclTerraform">toHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.toMetadata">toMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.toTerraform">toTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.addDependsOn">addDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.addMoveTarget">addMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.hasResourceMove">hasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.importFrom">importFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.instanceFqn">instanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.moveFromId">moveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.moveTo">moveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.moveToId">moveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.putProviderConfiguration">putProviderConfiguration</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.resetProviderConfiguration">resetProviderConfiguration</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.resetRegion">resetRegion</a></code> | *No description.* |

---

##### `toString` <a name="toString" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.toString"></a>

```typescript
public toString(): string
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.with"></a>

```typescript
public with(mixins: ...IMixin[]): IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.with.parameter.mixins"></a>

- *Type:* ...constructs.IMixin[]

The mixins to apply.

---

##### `addOverride` <a name="addOverride" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.addOverride"></a>

```typescript
public addOverride(path: string, value: any): void
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.addOverride.parameter.path"></a>

- *Type:* string

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.addOverride.parameter.value"></a>

- *Type:* any

---

##### `overrideLogicalId` <a name="overrideLogicalId" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.overrideLogicalId"></a>

```typescript
public overrideLogicalId(newLogicalId: string): void
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* string

The new logical ID to use for this stack element.

---

##### `resetOverrideLogicalId` <a name="resetOverrideLogicalId" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.resetOverrideLogicalId"></a>

```typescript
public resetOverrideLogicalId(): void
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `toHclTerraform` <a name="toHclTerraform" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.toHclTerraform"></a>

```typescript
public toHclTerraform(): any
```

##### `toMetadata` <a name="toMetadata" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.toMetadata"></a>

```typescript
public toMetadata(): any
```

##### `toTerraform` <a name="toTerraform" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.toTerraform"></a>

```typescript
public toTerraform(): any
```

Adds this resource to the terraform JSON output.

##### `addDependsOn` <a name="addDependsOn" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.addDependsOn"></a>

```typescript
public addDependsOn(dependency: ITerraformDependable): void
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `addMoveTarget` <a name="addMoveTarget" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.addMoveTarget"></a>

```typescript
public addMoveTarget(moveTarget: string): void
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.addMoveTarget.parameter.moveTarget"></a>

- *Type:* string

The string move target that will correspond to this resource.

---

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `hasResourceMove` <a name="hasResourceMove" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.hasResourceMove"></a>

```typescript
public hasResourceMove(): TerraformResourceMoveByTarget | TerraformResourceMoveById
```

##### `importFrom` <a name="importFrom" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.importFrom"></a>

```typescript
public importFrom(id: string, provider?: TerraformProvider): void
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.importFrom.parameter.id"></a>

- *Type:* string

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.importFrom.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `instanceFqn` <a name="instanceFqn" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.instanceFqn"></a>

```typescript
public instanceFqn(key: string | number): string
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.instanceFqn.parameter.key"></a>

- *Type:* string | number

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `moveFromId` <a name="moveFromId" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.moveFromId"></a>

```typescript
public moveFromId(id: string): void
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.moveFromId.parameter.id"></a>

- *Type:* string

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `moveTo` <a name="moveTo" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.moveTo"></a>

```typescript
public moveTo(moveTarget: string, index?: string | number): void
```

Moves this resource to the target resource given by moveTarget.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.moveTo.parameter.moveTarget"></a>

- *Type:* string

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.moveTo.parameter.index"></a>

- *Type:* string | number

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `moveToId` <a name="moveToId" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.moveToId"></a>

```typescript
public moveToId(id: string): void
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.moveToId.parameter.id"></a>

- *Type:* string

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `putProviderConfiguration` <a name="putProviderConfiguration" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.putProviderConfiguration"></a>

```typescript
public putProviderConfiguration(value: IResolvable | ContinuumIntegrationProviderConfiguration[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.putProviderConfiguration.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfiguration">ContinuumIntegrationProviderConfiguration</a>[]

---

##### `resetProviderConfiguration` <a name="resetProviderConfiguration" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.resetProviderConfiguration"></a>

```typescript
public resetProviderConfiguration(): void
```

##### `resetRegion` <a name="resetRegion" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.resetRegion"></a>

```typescript
public resetRegion(): void
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.isTerraformElement">isTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.isTerraformResource">isTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.generateConfigForImport">generateConfigForImport</a></code> | Generates CDKTN code for importing a ContinuumIntegration resource upon running "cdktn plan <stack-name>". |

---

##### `isConstruct` <a name="isConstruct" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.isConstruct"></a>

```typescript
import { continuumIntegration } from '@cdktn/provider-aws'

continuumIntegration.ContinuumIntegration.isConstruct(x: any)
```

Checks if `x` is a construct.

Use this method instead of `instanceof` to properly detect `Construct`
instances, even when the construct library is symlinked.

Explanation: in JavaScript, multiple copies of the `constructs` library on
disk are seen as independent, completely different libraries. As a
consequence, the class `Construct` in each copy of the `constructs` library
is seen as a different class, and an instance of one class will not test as
`instanceof` the other class. `npm install` will not create installations
like this, but users may manually symlink construct libraries together or
use a monorepo tool: in those cases, multiple copies of the `constructs`
library can be accidentally installed, and `instanceof` will behave
unpredictably. It is safest to avoid using `instanceof`, and using
this type-testing method instead.

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.isConstruct.parameter.x"></a>

- *Type:* any

Any object.

---

##### `isTerraformElement` <a name="isTerraformElement" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.isTerraformElement"></a>

```typescript
import { continuumIntegration } from '@cdktn/provider-aws'

continuumIntegration.ContinuumIntegration.isTerraformElement(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.isTerraformElement.parameter.x"></a>

- *Type:* any

---

##### `isTerraformResource` <a name="isTerraformResource" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.isTerraformResource"></a>

```typescript
import { continuumIntegration } from '@cdktn/provider-aws'

continuumIntegration.ContinuumIntegration.isTerraformResource(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.isTerraformResource.parameter.x"></a>

- *Type:* any

---

##### `generateConfigForImport` <a name="generateConfigForImport" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.generateConfigForImport"></a>

```typescript
import { continuumIntegration } from '@cdktn/provider-aws'

continuumIntegration.ContinuumIntegration.generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: TerraformProvider)
```

Generates CDKTN code for importing a ContinuumIntegration resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.generateConfigForImport.parameter.importToId"></a>

- *Type:* string

The construct id used in the generated config for the ContinuumIntegration to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.generateConfigForImport.parameter.importFromId"></a>

- *Type:* string

The id of the existing ContinuumIntegration that should be imported.

Refer to the {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/continuum_integration#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the ContinuumIntegration to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.cdktfStack">cdktfStack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.friendlyUniqueId">friendlyUniqueId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.terraformMetaArguments">terraformMetaArguments</a></code> | <code>{[ key: string ]: any}</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.terraformResourceType">terraformResourceType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.terraformGeneratorMetadata">terraformGeneratorMetadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.dependsOn">dependsOn</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.provisioners">provisioners</a></code> | <code>cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.arn">arn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.createdAt">createdAt</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.id">id</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.integrationType">integrationType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.providerConfiguration">providerConfiguration</a></code> | <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationList">ContinuumIntegrationProviderConfigurationList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.updatedAt">updatedAt</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.nameInput">nameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.providerConfigurationInput">providerConfigurationInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfiguration">ContinuumIntegrationProviderConfiguration</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.regionInput">regionInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.name">name</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.region">region</a></code> | <code>string</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.node"></a>

```typescript
public readonly node: Node;
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktfStack`<sup>Required</sup> <a name="cdktfStack" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.cdktfStack"></a>

```typescript
public readonly cdktfStack: TerraformStack;
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `friendlyUniqueId`<sup>Required</sup> <a name="friendlyUniqueId" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.friendlyUniqueId"></a>

```typescript
public readonly friendlyUniqueId: string;
```

- *Type:* string

---

##### `terraformMetaArguments`<sup>Required</sup> <a name="terraformMetaArguments" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.terraformMetaArguments"></a>

```typescript
public readonly terraformMetaArguments: {[ key: string ]: any};
```

- *Type:* {[ key: string ]: any}

---

##### `terraformResourceType`<sup>Required</sup> <a name="terraformResourceType" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.terraformResourceType"></a>

```typescript
public readonly terraformResourceType: string;
```

- *Type:* string

---

##### `terraformGeneratorMetadata`<sup>Optional</sup> <a name="terraformGeneratorMetadata" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.terraformGeneratorMetadata"></a>

```typescript
public readonly terraformGeneratorMetadata: TerraformProviderGeneratorMetadata;
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.connection"></a>

```typescript
public readonly connection: SSHProvisionerConnection | WinrmProvisionerConnection;
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.dependsOn"></a>

```typescript
public readonly dependsOn: string[];
```

- *Type:* string[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.provisioners"></a>

```typescript
public readonly provisioners: (FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner)[];
```

- *Type:* cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner[]

---

##### `arn`<sup>Required</sup> <a name="arn" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.arn"></a>

```typescript
public readonly arn: string;
```

- *Type:* string

---

##### `createdAt`<sup>Required</sup> <a name="createdAt" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.createdAt"></a>

```typescript
public readonly createdAt: string;
```

- *Type:* string

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.id"></a>

```typescript
public readonly id: string;
```

- *Type:* string

---

##### `integrationType`<sup>Required</sup> <a name="integrationType" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.integrationType"></a>

```typescript
public readonly integrationType: string;
```

- *Type:* string

---

##### `providerConfiguration`<sup>Required</sup> <a name="providerConfiguration" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.providerConfiguration"></a>

```typescript
public readonly providerConfiguration: ContinuumIntegrationProviderConfigurationList;
```

- *Type:* <a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationList">ContinuumIntegrationProviderConfigurationList</a>

---

##### `updatedAt`<sup>Required</sup> <a name="updatedAt" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.updatedAt"></a>

```typescript
public readonly updatedAt: string;
```

- *Type:* string

---

##### `nameInput`<sup>Optional</sup> <a name="nameInput" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.nameInput"></a>

```typescript
public readonly nameInput: string;
```

- *Type:* string

---

##### `providerConfigurationInput`<sup>Optional</sup> <a name="providerConfigurationInput" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.providerConfigurationInput"></a>

```typescript
public readonly providerConfigurationInput: IResolvable | ContinuumIntegrationProviderConfiguration[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfiguration">ContinuumIntegrationProviderConfiguration</a>[]

---

##### `regionInput`<sup>Optional</sup> <a name="regionInput" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.regionInput"></a>

```typescript
public readonly regionInput: string;
```

- *Type:* string

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

---

##### `region`<sup>Required</sup> <a name="region" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.region"></a>

```typescript
public readonly region: string;
```

- *Type:* string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.tfResourceType">tfResourceType</a></code> | <code>string</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegration.property.tfResourceType"></a>

```typescript
public readonly tfResourceType: string;
```

- *Type:* string

---

## Structs <a name="Structs" id="Structs"></a>

### ContinuumIntegrationConfig <a name="ContinuumIntegrationConfig" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationConfig.Initializer"></a>

```typescript
import { continuumIntegration } from '@cdktn/provider-aws'

const continuumIntegrationConfig: continuumIntegration.ContinuumIntegrationConfig = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationConfig.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationConfig.property.dependsOn">dependsOn</a></code> | <code>cdktn.ITerraformDependable[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationConfig.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationConfig.property.provisioners">provisioners</a></code> | <code>cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationConfig.property.name">name</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/continuum_integration#name \| ContinuumIntegration#name}. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationConfig.property.providerConfiguration">providerConfiguration</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfiguration">ContinuumIntegrationProviderConfiguration</a>[]</code> | provider_configuration block. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationConfig.property.region">region</a></code> | <code>string</code> | Region where this resource will be [managed](https://docs.aws.amazon.com/general/latest/gr/rande.html#regional-endpoints). Defaults to the Region set in the [provider configuration](https://registry.terraform.io/providers/hashicorp/aws/latest/docs#aws-configuration-reference). |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationConfig.property.connection"></a>

```typescript
public readonly connection: SSHProvisionerConnection | WinrmProvisionerConnection;
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationConfig.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationConfig.property.dependsOn"></a>

```typescript
public readonly dependsOn: ITerraformDependable[];
```

- *Type:* cdktn.ITerraformDependable[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationConfig.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationConfig.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationConfig.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationConfig.property.provisioners"></a>

```typescript
public readonly provisioners: (FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner)[];
```

- *Type:* cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner[]

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationConfig.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/continuum_integration#name | ContinuumIntegration#name}.

---

##### `providerConfiguration`<sup>Optional</sup> <a name="providerConfiguration" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationConfig.property.providerConfiguration"></a>

```typescript
public readonly providerConfiguration: IResolvable | ContinuumIntegrationProviderConfiguration[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfiguration">ContinuumIntegrationProviderConfiguration</a>[]

provider_configuration block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/continuum_integration#provider_configuration | ContinuumIntegration#provider_configuration}

---

##### `region`<sup>Optional</sup> <a name="region" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationConfig.property.region"></a>

```typescript
public readonly region: string;
```

- *Type:* string

Region where this resource will be [managed](https://docs.aws.amazon.com/general/latest/gr/rande.html#regional-endpoints). Defaults to the Region set in the [provider configuration](https://registry.terraform.io/providers/hashicorp/aws/latest/docs#aws-configuration-reference).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/continuum_integration#region | ContinuumIntegration#region}

---

### ContinuumIntegrationProviderConfiguration <a name="ContinuumIntegrationProviderConfiguration" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfiguration"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfiguration.Initializer"></a>

```typescript
import { continuumIntegration } from '@cdktn/provider-aws'

const continuumIntegrationProviderConfiguration: continuumIntegration.ContinuumIntegrationProviderConfiguration = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfiguration.property.github">github</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithub">ContinuumIntegrationProviderConfigurationGithub</a>[]</code> | github block. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfiguration.property.gitlab">gitlab</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlab">ContinuumIntegrationProviderConfigurationGitlab</a>[]</code> | gitlab block. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfiguration.property.s3">s3</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3">ContinuumIntegrationProviderConfigurationS3</a>[]</code> | s3 block. |

---

##### `github`<sup>Optional</sup> <a name="github" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfiguration.property.github"></a>

```typescript
public readonly github: IResolvable | ContinuumIntegrationProviderConfigurationGithub[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithub">ContinuumIntegrationProviderConfigurationGithub</a>[]

github block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/continuum_integration#github | ContinuumIntegration#github}

---

##### `gitlab`<sup>Optional</sup> <a name="gitlab" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfiguration.property.gitlab"></a>

```typescript
public readonly gitlab: IResolvable | ContinuumIntegrationProviderConfigurationGitlab[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlab">ContinuumIntegrationProviderConfigurationGitlab</a>[]

gitlab block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/continuum_integration#gitlab | ContinuumIntegration#gitlab}

---

##### `s3`<sup>Optional</sup> <a name="s3" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfiguration.property.s3"></a>

```typescript
public readonly s3: IResolvable | ContinuumIntegrationProviderConfigurationS3[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3">ContinuumIntegrationProviderConfigurationS3</a>[]

s3 block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/continuum_integration#s3 | ContinuumIntegration#s3}

---

### ContinuumIntegrationProviderConfigurationGithub <a name="ContinuumIntegrationProviderConfigurationGithub" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithub"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithub.Initializer"></a>

```typescript
import { continuumIntegration } from '@cdktn/provider-aws'

const continuumIntegrationProviderConfigurationGithub: continuumIntegration.ContinuumIntegrationProviderConfigurationGithub = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithub.property.authorization">authorization</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorization">ContinuumIntegrationProviderConfigurationGithubAuthorization</a>[]</code> | authorization block. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithub.property.organizationName">organizationName</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/continuum_integration#organization_name \| ContinuumIntegration#organization_name}. |

---

##### `authorization`<sup>Optional</sup> <a name="authorization" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithub.property.authorization"></a>

```typescript
public readonly authorization: IResolvable | ContinuumIntegrationProviderConfigurationGithubAuthorization[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorization">ContinuumIntegrationProviderConfigurationGithubAuthorization</a>[]

authorization block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/continuum_integration#authorization | ContinuumIntegration#authorization}

---

##### `organizationName`<sup>Optional</sup> <a name="organizationName" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithub.property.organizationName"></a>

```typescript
public readonly organizationName: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/continuum_integration#organization_name | ContinuumIntegration#organization_name}.

---

### ContinuumIntegrationProviderConfigurationGithubAuthorization <a name="ContinuumIntegrationProviderConfigurationGithubAuthorization" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorization"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorization.Initializer"></a>

```typescript
import { continuumIntegration } from '@cdktn/provider-aws'

const continuumIntegrationProviderConfigurationGithubAuthorization: continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorization = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorization.property.authorizationCode">authorizationCode</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/continuum_integration#authorization_code \| ContinuumIntegration#authorization_code}. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorization.property.state">state</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/continuum_integration#state \| ContinuumIntegration#state}. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorization.property.redirectUrl">redirectUrl</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/continuum_integration#redirect_url \| ContinuumIntegration#redirect_url}. |

---

##### `authorizationCode`<sup>Required</sup> <a name="authorizationCode" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorization.property.authorizationCode"></a>

```typescript
public readonly authorizationCode: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/continuum_integration#authorization_code | ContinuumIntegration#authorization_code}.

---

##### `state`<sup>Required</sup> <a name="state" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorization.property.state"></a>

```typescript
public readonly state: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/continuum_integration#state | ContinuumIntegration#state}.

---

##### `redirectUrl`<sup>Optional</sup> <a name="redirectUrl" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorization.property.redirectUrl"></a>

```typescript
public readonly redirectUrl: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/continuum_integration#redirect_url | ContinuumIntegration#redirect_url}.

---

### ContinuumIntegrationProviderConfigurationGitlab <a name="ContinuumIntegrationProviderConfigurationGitlab" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlab"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlab.Initializer"></a>

```typescript
import { continuumIntegration } from '@cdktn/provider-aws'

const continuumIntegrationProviderConfigurationGitlab: continuumIntegration.ContinuumIntegrationProviderConfigurationGitlab = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlab.property.accessToken">accessToken</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/continuum_integration#access_token \| ContinuumIntegration#access_token}. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlab.property.instanceUrl">instanceUrl</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/continuum_integration#instance_url \| ContinuumIntegration#instance_url}. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlab.property.targetPath">targetPath</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/continuum_integration#target_path \| ContinuumIntegration#target_path}. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlab.property.targetType">targetType</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/continuum_integration#target_type \| ContinuumIntegration#target_type}. |

---

##### `accessToken`<sup>Required</sup> <a name="accessToken" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlab.property.accessToken"></a>

```typescript
public readonly accessToken: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/continuum_integration#access_token | ContinuumIntegration#access_token}.

---

##### `instanceUrl`<sup>Required</sup> <a name="instanceUrl" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlab.property.instanceUrl"></a>

```typescript
public readonly instanceUrl: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/continuum_integration#instance_url | ContinuumIntegration#instance_url}.

---

##### `targetPath`<sup>Required</sup> <a name="targetPath" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlab.property.targetPath"></a>

```typescript
public readonly targetPath: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/continuum_integration#target_path | ContinuumIntegration#target_path}.

---

##### `targetType`<sup>Required</sup> <a name="targetType" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlab.property.targetType"></a>

```typescript
public readonly targetType: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/continuum_integration#target_type | ContinuumIntegration#target_type}.

---

### ContinuumIntegrationProviderConfigurationS3 <a name="ContinuumIntegrationProviderConfigurationS3" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3.Initializer"></a>

```typescript
import { continuumIntegration } from '@cdktn/provider-aws'

const continuumIntegrationProviderConfigurationS3: continuumIntegration.ContinuumIntegrationProviderConfigurationS3 = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3.property.bucket">bucket</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/continuum_integration#bucket \| ContinuumIntegration#bucket}. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3.property.externalId">externalId</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/continuum_integration#external_id \| ContinuumIntegration#external_id}. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3.property.roleArn">roleArn</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/continuum_integration#role_arn \| ContinuumIntegration#role_arn}. |

---

##### `bucket`<sup>Required</sup> <a name="bucket" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3.property.bucket"></a>

```typescript
public readonly bucket: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/continuum_integration#bucket | ContinuumIntegration#bucket}.

---

##### `externalId`<sup>Required</sup> <a name="externalId" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3.property.externalId"></a>

```typescript
public readonly externalId: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/continuum_integration#external_id | ContinuumIntegration#external_id}.

---

##### `roleArn`<sup>Required</sup> <a name="roleArn" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3.property.roleArn"></a>

```typescript
public readonly roleArn: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/continuum_integration#role_arn | ContinuumIntegration#role_arn}.

---

## Classes <a name="Classes" id="Classes"></a>

### ContinuumIntegrationProviderConfigurationGithubAuthorizationList <a name="ContinuumIntegrationProviderConfigurationGithubAuthorizationList" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationList.Initializer"></a>

```typescript
import { continuumIntegration } from '@cdktn/provider-aws'

new continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationList(terraformResource: IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationList.Initializer.parameter.wrapsSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationList.allWithMapKey">allWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationList.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationList.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationList.get">get</a></code> | *No description.* |

---

##### `allWithMapKey` <a name="allWithMapKey" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationList.allWithMapKey"></a>

```typescript
public allWithMapKey(mapKeyAttributeName: string): DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationList.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `resolve` <a name="resolve" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationList.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationList.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationList.get"></a>

```typescript
public get(index: number): ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationList.get.parameter.index"></a>

- *Type:* number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationList.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationList.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationList.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorization">ContinuumIntegrationProviderConfigurationGithubAuthorization</a>[]</code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationList.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationList.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationList.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | ContinuumIntegrationProviderConfigurationGithubAuthorization[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorization">ContinuumIntegrationProviderConfigurationGithubAuthorization</a>[]

---


### ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference <a name="ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.Initializer"></a>

```typescript
import { continuumIntegration } from '@cdktn/provider-aws'

new continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.resetRedirectUrl">resetRedirectUrl</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetRedirectUrl` <a name="resetRedirectUrl" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.resetRedirectUrl"></a>

```typescript
public resetRedirectUrl(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.property.authorizationCodeInput">authorizationCodeInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.property.redirectUrlInput">redirectUrlInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.property.stateInput">stateInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.property.authorizationCode">authorizationCode</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.property.redirectUrl">redirectUrl</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.property.state">state</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorization">ContinuumIntegrationProviderConfigurationGithubAuthorization</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `authorizationCodeInput`<sup>Optional</sup> <a name="authorizationCodeInput" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.property.authorizationCodeInput"></a>

```typescript
public readonly authorizationCodeInput: string;
```

- *Type:* string

---

##### `redirectUrlInput`<sup>Optional</sup> <a name="redirectUrlInput" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.property.redirectUrlInput"></a>

```typescript
public readonly redirectUrlInput: string;
```

- *Type:* string

---

##### `stateInput`<sup>Optional</sup> <a name="stateInput" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.property.stateInput"></a>

```typescript
public readonly stateInput: string;
```

- *Type:* string

---

##### `authorizationCode`<sup>Required</sup> <a name="authorizationCode" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.property.authorizationCode"></a>

```typescript
public readonly authorizationCode: string;
```

- *Type:* string

---

##### `redirectUrl`<sup>Required</sup> <a name="redirectUrl" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.property.redirectUrl"></a>

```typescript
public readonly redirectUrl: string;
```

- *Type:* string

---

##### `state`<sup>Required</sup> <a name="state" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.property.state"></a>

```typescript
public readonly state: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | ContinuumIntegrationProviderConfigurationGithubAuthorization;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorization">ContinuumIntegrationProviderConfigurationGithubAuthorization</a>

---


### ContinuumIntegrationProviderConfigurationGithubList <a name="ContinuumIntegrationProviderConfigurationGithubList" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubList.Initializer"></a>

```typescript
import { continuumIntegration } from '@cdktn/provider-aws'

new continuumIntegration.ContinuumIntegrationProviderConfigurationGithubList(terraformResource: IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubList.Initializer.parameter.wrapsSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubList.allWithMapKey">allWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubList.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubList.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubList.get">get</a></code> | *No description.* |

---

##### `allWithMapKey` <a name="allWithMapKey" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubList.allWithMapKey"></a>

```typescript
public allWithMapKey(mapKeyAttributeName: string): DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubList.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `resolve` <a name="resolve" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubList.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubList.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubList.get"></a>

```typescript
public get(index: number): ContinuumIntegrationProviderConfigurationGithubOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubList.get.parameter.index"></a>

- *Type:* number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubList.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubList.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubList.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithub">ContinuumIntegrationProviderConfigurationGithub</a>[]</code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubList.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubList.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubList.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | ContinuumIntegrationProviderConfigurationGithub[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithub">ContinuumIntegrationProviderConfigurationGithub</a>[]

---


### ContinuumIntegrationProviderConfigurationGithubOutputReference <a name="ContinuumIntegrationProviderConfigurationGithubOutputReference" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.Initializer"></a>

```typescript
import { continuumIntegration } from '@cdktn/provider-aws'

new continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.putAuthorization">putAuthorization</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.resetAuthorization">resetAuthorization</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.resetOrganizationName">resetOrganizationName</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putAuthorization` <a name="putAuthorization" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.putAuthorization"></a>

```typescript
public putAuthorization(value: IResolvable | ContinuumIntegrationProviderConfigurationGithubAuthorization[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.putAuthorization.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorization">ContinuumIntegrationProviderConfigurationGithubAuthorization</a>[]

---

##### `resetAuthorization` <a name="resetAuthorization" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.resetAuthorization"></a>

```typescript
public resetAuthorization(): void
```

##### `resetOrganizationName` <a name="resetOrganizationName" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.resetOrganizationName"></a>

```typescript
public resetOrganizationName(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.property.authorization">authorization</a></code> | <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationList">ContinuumIntegrationProviderConfigurationGithubAuthorizationList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.property.authorizationInput">authorizationInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorization">ContinuumIntegrationProviderConfigurationGithubAuthorization</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.property.organizationNameInput">organizationNameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.property.organizationName">organizationName</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithub">ContinuumIntegrationProviderConfigurationGithub</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `authorization`<sup>Required</sup> <a name="authorization" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.property.authorization"></a>

```typescript
public readonly authorization: ContinuumIntegrationProviderConfigurationGithubAuthorizationList;
```

- *Type:* <a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorizationList">ContinuumIntegrationProviderConfigurationGithubAuthorizationList</a>

---

##### `authorizationInput`<sup>Optional</sup> <a name="authorizationInput" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.property.authorizationInput"></a>

```typescript
public readonly authorizationInput: IResolvable | ContinuumIntegrationProviderConfigurationGithubAuthorization[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubAuthorization">ContinuumIntegrationProviderConfigurationGithubAuthorization</a>[]

---

##### `organizationNameInput`<sup>Optional</sup> <a name="organizationNameInput" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.property.organizationNameInput"></a>

```typescript
public readonly organizationNameInput: string;
```

- *Type:* string

---

##### `organizationName`<sup>Required</sup> <a name="organizationName" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.property.organizationName"></a>

```typescript
public readonly organizationName: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | ContinuumIntegrationProviderConfigurationGithub;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithub">ContinuumIntegrationProviderConfigurationGithub</a>

---


### ContinuumIntegrationProviderConfigurationGitlabList <a name="ContinuumIntegrationProviderConfigurationGitlabList" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabList.Initializer"></a>

```typescript
import { continuumIntegration } from '@cdktn/provider-aws'

new continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabList(terraformResource: IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabList.Initializer.parameter.wrapsSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabList.allWithMapKey">allWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabList.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabList.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabList.get">get</a></code> | *No description.* |

---

##### `allWithMapKey` <a name="allWithMapKey" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabList.allWithMapKey"></a>

```typescript
public allWithMapKey(mapKeyAttributeName: string): DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabList.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `resolve` <a name="resolve" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabList.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabList.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabList.get"></a>

```typescript
public get(index: number): ContinuumIntegrationProviderConfigurationGitlabOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabList.get.parameter.index"></a>

- *Type:* number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabList.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabList.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabList.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlab">ContinuumIntegrationProviderConfigurationGitlab</a>[]</code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabList.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabList.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabList.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | ContinuumIntegrationProviderConfigurationGitlab[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlab">ContinuumIntegrationProviderConfigurationGitlab</a>[]

---


### ContinuumIntegrationProviderConfigurationGitlabOutputReference <a name="ContinuumIntegrationProviderConfigurationGitlabOutputReference" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.Initializer"></a>

```typescript
import { continuumIntegration } from '@cdktn/provider-aws'

new continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.property.expiresAt">expiresAt</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.property.tokenRotation">tokenRotation</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.property.accessTokenInput">accessTokenInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.property.instanceUrlInput">instanceUrlInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.property.targetPathInput">targetPathInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.property.targetTypeInput">targetTypeInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.property.accessToken">accessToken</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.property.instanceUrl">instanceUrl</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.property.targetPath">targetPath</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.property.targetType">targetType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlab">ContinuumIntegrationProviderConfigurationGitlab</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `expiresAt`<sup>Required</sup> <a name="expiresAt" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.property.expiresAt"></a>

```typescript
public readonly expiresAt: string;
```

- *Type:* string

---

##### `tokenRotation`<sup>Required</sup> <a name="tokenRotation" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.property.tokenRotation"></a>

```typescript
public readonly tokenRotation: string;
```

- *Type:* string

---

##### `accessTokenInput`<sup>Optional</sup> <a name="accessTokenInput" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.property.accessTokenInput"></a>

```typescript
public readonly accessTokenInput: string;
```

- *Type:* string

---

##### `instanceUrlInput`<sup>Optional</sup> <a name="instanceUrlInput" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.property.instanceUrlInput"></a>

```typescript
public readonly instanceUrlInput: string;
```

- *Type:* string

---

##### `targetPathInput`<sup>Optional</sup> <a name="targetPathInput" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.property.targetPathInput"></a>

```typescript
public readonly targetPathInput: string;
```

- *Type:* string

---

##### `targetTypeInput`<sup>Optional</sup> <a name="targetTypeInput" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.property.targetTypeInput"></a>

```typescript
public readonly targetTypeInput: string;
```

- *Type:* string

---

##### `accessToken`<sup>Required</sup> <a name="accessToken" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.property.accessToken"></a>

```typescript
public readonly accessToken: string;
```

- *Type:* string

---

##### `instanceUrl`<sup>Required</sup> <a name="instanceUrl" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.property.instanceUrl"></a>

```typescript
public readonly instanceUrl: string;
```

- *Type:* string

---

##### `targetPath`<sup>Required</sup> <a name="targetPath" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.property.targetPath"></a>

```typescript
public readonly targetPath: string;
```

- *Type:* string

---

##### `targetType`<sup>Required</sup> <a name="targetType" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.property.targetType"></a>

```typescript
public readonly targetType: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | ContinuumIntegrationProviderConfigurationGitlab;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlab">ContinuumIntegrationProviderConfigurationGitlab</a>

---


### ContinuumIntegrationProviderConfigurationList <a name="ContinuumIntegrationProviderConfigurationList" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationList.Initializer"></a>

```typescript
import { continuumIntegration } from '@cdktn/provider-aws'

new continuumIntegration.ContinuumIntegrationProviderConfigurationList(terraformResource: IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationList.Initializer.parameter.wrapsSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationList.allWithMapKey">allWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationList.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationList.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationList.get">get</a></code> | *No description.* |

---

##### `allWithMapKey` <a name="allWithMapKey" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationList.allWithMapKey"></a>

```typescript
public allWithMapKey(mapKeyAttributeName: string): DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationList.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `resolve` <a name="resolve" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationList.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationList.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationList.get"></a>

```typescript
public get(index: number): ContinuumIntegrationProviderConfigurationOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationList.get.parameter.index"></a>

- *Type:* number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationList.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationList.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationList.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfiguration">ContinuumIntegrationProviderConfiguration</a>[]</code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationList.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationList.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationList.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | ContinuumIntegrationProviderConfiguration[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfiguration">ContinuumIntegrationProviderConfiguration</a>[]

---


### ContinuumIntegrationProviderConfigurationOutputReference <a name="ContinuumIntegrationProviderConfigurationOutputReference" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.Initializer"></a>

```typescript
import { continuumIntegration } from '@cdktn/provider-aws'

new continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.putGithub">putGithub</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.putGitlab">putGitlab</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.putS3">putS3</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.resetGithub">resetGithub</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.resetGitlab">resetGitlab</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.resetS3">resetS3</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putGithub` <a name="putGithub" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.putGithub"></a>

```typescript
public putGithub(value: IResolvable | ContinuumIntegrationProviderConfigurationGithub[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.putGithub.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithub">ContinuumIntegrationProviderConfigurationGithub</a>[]

---

##### `putGitlab` <a name="putGitlab" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.putGitlab"></a>

```typescript
public putGitlab(value: IResolvable | ContinuumIntegrationProviderConfigurationGitlab[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.putGitlab.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlab">ContinuumIntegrationProviderConfigurationGitlab</a>[]

---

##### `putS3` <a name="putS3" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.putS3"></a>

```typescript
public putS3(value: IResolvable | ContinuumIntegrationProviderConfigurationS3[]): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.putS3.parameter.value"></a>

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3">ContinuumIntegrationProviderConfigurationS3</a>[]

---

##### `resetGithub` <a name="resetGithub" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.resetGithub"></a>

```typescript
public resetGithub(): void
```

##### `resetGitlab` <a name="resetGitlab" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.resetGitlab"></a>

```typescript
public resetGitlab(): void
```

##### `resetS3` <a name="resetS3" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.resetS3"></a>

```typescript
public resetS3(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.property.github">github</a></code> | <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubList">ContinuumIntegrationProviderConfigurationGithubList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.property.gitlab">gitlab</a></code> | <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabList">ContinuumIntegrationProviderConfigurationGitlabList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.property.s3">s3</a></code> | <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3List">ContinuumIntegrationProviderConfigurationS3List</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.property.githubInput">githubInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithub">ContinuumIntegrationProviderConfigurationGithub</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.property.gitlabInput">gitlabInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlab">ContinuumIntegrationProviderConfigurationGitlab</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.property.s3Input">s3Input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3">ContinuumIntegrationProviderConfigurationS3</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfiguration">ContinuumIntegrationProviderConfiguration</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `github`<sup>Required</sup> <a name="github" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.property.github"></a>

```typescript
public readonly github: ContinuumIntegrationProviderConfigurationGithubList;
```

- *Type:* <a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithubList">ContinuumIntegrationProviderConfigurationGithubList</a>

---

##### `gitlab`<sup>Required</sup> <a name="gitlab" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.property.gitlab"></a>

```typescript
public readonly gitlab: ContinuumIntegrationProviderConfigurationGitlabList;
```

- *Type:* <a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlabList">ContinuumIntegrationProviderConfigurationGitlabList</a>

---

##### `s3`<sup>Required</sup> <a name="s3" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.property.s3"></a>

```typescript
public readonly s3: ContinuumIntegrationProviderConfigurationS3List;
```

- *Type:* <a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3List">ContinuumIntegrationProviderConfigurationS3List</a>

---

##### `githubInput`<sup>Optional</sup> <a name="githubInput" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.property.githubInput"></a>

```typescript
public readonly githubInput: IResolvable | ContinuumIntegrationProviderConfigurationGithub[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGithub">ContinuumIntegrationProviderConfigurationGithub</a>[]

---

##### `gitlabInput`<sup>Optional</sup> <a name="gitlabInput" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.property.gitlabInput"></a>

```typescript
public readonly gitlabInput: IResolvable | ContinuumIntegrationProviderConfigurationGitlab[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationGitlab">ContinuumIntegrationProviderConfigurationGitlab</a>[]

---

##### `s3Input`<sup>Optional</sup> <a name="s3Input" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.property.s3Input"></a>

```typescript
public readonly s3Input: IResolvable | ContinuumIntegrationProviderConfigurationS3[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3">ContinuumIntegrationProviderConfigurationS3</a>[]

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | ContinuumIntegrationProviderConfiguration;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfiguration">ContinuumIntegrationProviderConfiguration</a>

---


### ContinuumIntegrationProviderConfigurationS3List <a name="ContinuumIntegrationProviderConfigurationS3List" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3List"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3List.Initializer"></a>

```typescript
import { continuumIntegration } from '@cdktn/provider-aws'

new continuumIntegration.ContinuumIntegrationProviderConfigurationS3List(terraformResource: IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3List.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3List.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3List.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3List.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3List.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3List.Initializer.parameter.wrapsSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3List.allWithMapKey">allWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3List.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3List.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3List.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3List.get">get</a></code> | *No description.* |

---

##### `allWithMapKey` <a name="allWithMapKey" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3List.allWithMapKey"></a>

```typescript
public allWithMapKey(mapKeyAttributeName: string): DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3List.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3List.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `resolve` <a name="resolve" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3List.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3List.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3List.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3List.get"></a>

```typescript
public get(index: number): ContinuumIntegrationProviderConfigurationS3OutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3List.get.parameter.index"></a>

- *Type:* number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3List.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3List.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3List.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3">ContinuumIntegrationProviderConfigurationS3</a>[]</code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3List.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3List.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3List.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | ContinuumIntegrationProviderConfigurationS3[];
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3">ContinuumIntegrationProviderConfigurationS3</a>[]

---


### ContinuumIntegrationProviderConfigurationS3OutputReference <a name="ContinuumIntegrationProviderConfigurationS3OutputReference" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.Initializer"></a>

```typescript
import { continuumIntegration } from '@cdktn/provider-aws'

new continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.property.bucketInput">bucketInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.property.externalIdInput">externalIdInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.property.roleArnInput">roleArnInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.property.bucket">bucket</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.property.externalId">externalId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.property.roleArn">roleArn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3">ContinuumIntegrationProviderConfigurationS3</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `bucketInput`<sup>Optional</sup> <a name="bucketInput" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.property.bucketInput"></a>

```typescript
public readonly bucketInput: string;
```

- *Type:* string

---

##### `externalIdInput`<sup>Optional</sup> <a name="externalIdInput" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.property.externalIdInput"></a>

```typescript
public readonly externalIdInput: string;
```

- *Type:* string

---

##### `roleArnInput`<sup>Optional</sup> <a name="roleArnInput" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.property.roleArnInput"></a>

```typescript
public readonly roleArnInput: string;
```

- *Type:* string

---

##### `bucket`<sup>Required</sup> <a name="bucket" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.property.bucket"></a>

```typescript
public readonly bucket: string;
```

- *Type:* string

---

##### `externalId`<sup>Required</sup> <a name="externalId" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.property.externalId"></a>

```typescript
public readonly externalId: string;
```

- *Type:* string

---

##### `roleArn`<sup>Required</sup> <a name="roleArn" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.property.roleArn"></a>

```typescript
public readonly roleArn: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3OutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | ContinuumIntegrationProviderConfigurationS3;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-aws.continuumIntegration.ContinuumIntegrationProviderConfigurationS3">ContinuumIntegrationProviderConfigurationS3</a>

---



